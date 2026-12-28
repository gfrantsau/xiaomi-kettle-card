import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";

const source = readFileSync(new URL("../xiaomi-kettle-card.js", import.meta.url), "utf8");
const packageMetadata = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const customElementsRegistry = new Map();

class FakeHTMLElement {
  attachShadow() {
    this.shadowRoot = {
      addEventListener() {},
      removeEventListener() {},
    };
    return this.shadowRoot;
  }
}

const sandbox = {
  console,
  HTMLElement: FakeHTMLElement,
  customElements: {
    define(name, constructor) {
      customElementsRegistry.set(name, constructor);
    },
    get(name) {
      return customElementsRegistry.get(name);
    },
  },
  window: { customCards: [] },
  navigator: { vibrate() {} },
  document: {},
  ResizeObserver: class {
    observe() {}
    disconnect() {}
  },
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  requestAnimationFrame() {
    return 1;
  },
  cancelAnimationFrame() {},
};

const testSource = `${source}
globalThis.__testExports = {
  normalizeStatus,
  clampStep,
  formatHours,
  formatRemaining,
  getTimeUnitFactor,
  getStateMinutes,
};
`;
vm.runInNewContext(testSource, sandbox, { filename: "xiaomi-kettle-card.js" });

const helpers = sandbox.__testExports;

const Card = customElementsRegistry.get("xiaomi-kettle-card");
assert.ok(Card, "card custom element is registered");

function createCard({
  target = 90,
  status = "Standby",
  current = 25,
  keepWarm = "off",
} = {}) {
  const ids = {
    kettle: "water_heater.kitchen_xiaomi_smart_kettle_2_pro",
    keepWarmTemp: "water_heater.kitchen_xiaomi_smart_kettle_2_pro_keep_warm_temperature",
    status: "sensor.kitchen_xiaomi_smart_kettle_2_pro_status",
    temperature: "sensor.kitchen_xiaomi_smart_kettle_2_pro_water_temperature",
    lifted: "binary_sensor.kitchen_xiaomi_smart_kettle_2_pro_lifted",
    warmingTime: "sensor.kitchen_xiaomi_smart_kettle_2_pro_warming_time",
    keepWarmTime: "number.kitchen_xiaomi_smart_kettle_2_pro_keep_warm_time",
    heat: "button.kitchen_xiaomi_smart_kettle_2_pro_heat",
    boil: "button.kitchen_xiaomi_smart_kettle_2_pro_boil",
    stop: "button.kitchen_xiaomi_smart_kettle_2_pro_stop",
  };

  const serviceCalls = [];
  const hass = {
    config: { unit_system: { temperature: "°C" } },
    states: {
      [ids.kettle]: {
        state: "on",
        attributes: { temperature: target },
      },
      [ids.keepWarmTemp]: {
        state: keepWarm,
        attributes: { temperature: 60 },
      },
      [ids.status]: {
        state: status,
        attributes: {},
      },
      [ids.temperature]: {
        state: String(current),
        attributes: { unit_of_measurement: "°C" },
      },
      [ids.lifted]: {
        state: "off",
        attributes: {},
      },
      [ids.warmingTime]: {
        state: "0",
        attributes: { unit_of_measurement: "min" },
      },
      [ids.keepWarmTime]: {
        state: "2",
        attributes: { min: 1, max: 24, step: 0.5 },
      },
      [ids.heat]: { state: "unknown", attributes: {} },
      [ids.boil]: { state: "unknown", attributes: {} },
      [ids.stop]: { state: "unknown", attributes: {} },
    },
    entities: {},
    async callService(domain, service, data) {
      serviceCalls.push({ domain, service, data });
    },
  };

  const card = new Card();
  card.setConfig({ entity: ids.kettle, name: "Kitchen" });
  card._hass = hass;
  card._entities = card._resolveEntities();
  card._update = () => {};
  card._press = async (id) => {
    serviceCalls.push({ pressed: id });
    return true;
  };

  return { card, hass, ids, serviceCalls };
}

test("card source version matches package version", () => {
  const match = source.match(/const CARD_VERSION = "([^"]+)";/);
  assert.ok(match, "CARD_VERSION constant is present");
  assert.equal(match[1], packageMetadata.version);
});

test("setConfig keeps only supported user-facing options", () => {
  const card = new Card();
  card.setConfig({
    entity: "water_heater.kettle",
    name: "Kitchen",
    image: "/local/kettle.png",
    border: false,
    heat_entity: "button.bad",
  });

  assert.deepEqual(JSON.parse(JSON.stringify(card._config)), {
    name: "Kitchen",
    border: false,
    entity: "water_heater.kettle",
    image: "/local/kettle.png",
  });
});

test("status normalization and classification cover all active states", () => {
  const { card } = createCard();

  assert.equal(helpers.normalizeStatus("Cooling_Down"), "cooling down");
  assert.equal(helpers.normalizeStatus("Boiling"), "boiling");

  for (const [state, expected] of [
    ["Standby", "standby"],
    ["Heating", "heating"],
    ["Boiling", "boiling"],
    ["Cooling down", "cooling down"],
    ["Keeping warm", "keeping warm"],
  ]) {
    assert.equal(card._statusKind({ state, attributes: {} }), expected);
  }

  assert.equal(card._statusKind({ state: "unknown", attributes: {} }), "unknown");
});

test("temperature and time helpers clamp and normalize values", () => {
  const { card } = createCard();

  assert.equal(helpers.clampStep(39, 40, 99, 1), 40);
  assert.equal(helpers.clampStep(98.6, 40, 99, 1), 99);
  assert.equal(helpers.clampStep(120, 40, 99, 1), 99);
  assert.equal(helpers.formatHours(2.5), "02:30");
  assert.equal(helpers.formatRemaining(45), "00:45 left");

  assert.equal(helpers.getTimeUnitFactor({ attributes: { unit_of_measurement: "h" } }), 1);
  assert.equal(helpers.getTimeUnitFactor({ attributes: { unit_of_measurement: "min" } }), 60);
  assert.equal(helpers.getTimeUnitFactor({ attributes: { unit_of_measurement: "s" } }), 3600);
  assert.equal(helpers.getStateMinutes({ state: "1.5", attributes: { unit_of_measurement: "h" } }), 90);
  assert.equal(helpers.getStateMinutes({ state: "120", attributes: { unit_of_measurement: "s" } }), 2);
});

test("entity discovery resolves the kettle and its related entities", () => {
  const { card, ids } = createCard();

  assert.deepEqual(JSON.parse(JSON.stringify(card._entities)), {
    kettle: ids.kettle,
    status: ids.status,
    temperature: ids.temperature,
    lifted: ids.lifted,
    warmingTime: ids.warmingTime,
    boil: ids.boil,
    heat: ids.heat,
    stop: ids.stop,
    target: ids.kettle,
    keepWarmTemp: ids.keepWarmTemp,
    keepWarmControl: ids.keepWarmTemp,
    keepWarmTime: ids.keepWarmTime,
  });
});


test("legacy non-Home-Assistant settings are fully removed", () => {
  const legacyKeys = [
    "boilingNotification",
    "doNotDisturb",
    "keepWarmNotification",
    "rememberTemperatureAfterLifting",
  ];
  const legacyEntitySuffixes = [
    "_boiling_reminder",
    "_do_not_disturb",
    "_keep_warm_reminder",
    "_remember_temperature_after_lifting",
  ];

  for (const key of legacyKeys) {
    assert.equal(source.includes(key), false, `legacy setting key remains: ${key}`);
  }
  for (const suffix of legacyEntitySuffixes) {
    assert.equal(source.includes(suffix), false, `legacy entity relation remains: ${suffix}`);
  }

  const { card } = createCard();
  for (const key of legacyKeys) {
    assert.equal(Object.prototype.hasOwnProperty.call(card._entities, key), false, `legacy entity key is exposed: ${key}`);
  }
});

test("action mode uses Heat for 40-98°C and Boil only at 99°C", () => {
  const { card } = createCard({ target: 98 });
  assert.equal(card._selectedActionMode(), "heat");

  card._hass.states[card._entities.kettle].attributes.temperature = 99;
  assert.equal(card._selectedActionMode(), "boil");

  card._hass.states[card._entities.kettle].attributes.temperature = 91;
  assert.equal(card._selectedActionMode(), "heat");
});

test("main action presses Heat or Boil according to the selected target", async () => {
  const heat = createCard({ target: 90 });
  await heat.card._onMainAction();
  assert.deepEqual(heat.serviceCalls, [{ pressed: heat.ids.heat }]);
  heat.card._clearPending();

  const boil = createCard({ target: 99 });
  await boil.card._onMainAction();
  assert.deepEqual(boil.serviceCalls, [{ pressed: boil.ids.boil }]);
  boil.card._clearPending();
});

test("main action stops an active kettle and disables Keep Warm", async () => {
  const { card, ids, serviceCalls } = createCard({
    status: "Heating",
    keepWarm: "on",
  });

  await card._onMainAction();

  assert.deepEqual(JSON.parse(JSON.stringify(serviceCalls)), [
    { pressed: ids.stop },
    {
      domain: "water_heater",
      service: "turn_off",
      data: { entity_id: ids.keepWarmTemp },
    },
  ]);
  card._clearPending();
});

test("target temperature updates Keep Warm temperature before lowering the target", async () => {
  const { card, ids, serviceCalls } = createCard({ target: 60 });

  card._hass.states[ids.keepWarmTemp].attributes.temperature = 80;
  await card._setTargetTemperature(70);

  assert.deepEqual(JSON.parse(JSON.stringify(serviceCalls)), [
    {
      domain: "water_heater",
      service: "set_temperature",
      data: { entity_id: ids.keepWarmTemp, temperature: 70 },
    },
    {
      domain: "water_heater",
      service: "set_temperature",
      data: { entity_id: ids.kettle, temperature: 70 },
    },
  ]);
});

test("pending state provides optimistic start and stop transitions", () => {
  const { card } = createCard({ status: "Standby" });

  card._pending = { target: "on", mode: "boil", until: Date.now() + 10000 };
  let result = card._applyPending(card._read());
  assert.equal(result.status, "Boiling");
  assert.equal(result.active, true);

  card._pending = { target: "off", until: Date.now() + 10000 };
  card._hass.states[card._entities.status].state = "Heating";
  result = card._applyPending(card._read());
  assert.equal(result.status, "Standby");
  assert.equal(result.active, false);
});

test("iOS scroll refactor removes persistent compositing triggers", () => {
  assert.match(source, /ha-card \{[^}]*overflow: visible;/);
  assert.doesNotMatch(source, /ha-card \{[^}]*overflow: hidden;/);
  assert.doesNotMatch(source, /-webkit-backdrop-filter\s*:/);
  assert.doesNotMatch(source, /(?:^|[^-])backdrop-filter\s*:/);
  assert.doesNotMatch(source, /(?:^|[;{\s])filter\s*:/);
  assert.doesNotMatch(source, /\bbox-shadow\s*:\s*(?!\s*none\b)[^;]+;/);
  assert.match(source, /ha-card \{[^}]*box-shadow: none;/);
  assert.doesNotMatch(source, /\btransform\s*:/);
  assert.doesNotMatch(source, /\btranslate\s*:/);
  assert.doesNotMatch(source, /opacity: \.85/);
});


test("swipe navigation uses intentional horizontal touch gestures", () => {
  assert.match(source, /\.views \{[^}]*touch-action: pan-y;/);
  assert.match(source, /_initSwipe\(\)/);
  assert.match(source, /views\.addEventListener\("pointerdown"/);
  assert.match(source, /views\.addEventListener\("pointermove"/);
  assert.match(source, /views\.addEventListener\("pointerup"/);
  assert.match(source, /const SWIPE_MIN_DISTANCE = 55;/);
  assert.match(source, /Math\.abs\(dx\) < SWIPE_MIN_DISTANCE/);
  assert.match(source, /screen === "main" && dx < 0/);
  assert.match(source, /screen === "settings" && dx > 0/);
  assert.match(source, /const SWIPE_SUPPRESS_MS = 500;/);
  assert.match(source, /this\._swipeSuppressUntil = Date\.now\(\) \+ SWIPE_SUPPRESS_MS/);
});

test("screen switching uses directional horizontal positioning without transforms", () => {
  assert.match(source, /\.view \{[\s\S]*?left: 100%;[\s\S]*?width: 100%;[\s\S]*?visibility: hidden;/);
  assert.match(source, /transition: left \.5s cubic-bezier\(\.22,.8,.2,1\), visibility 0s linear \.5s;/);
  assert.match(source, /ha-card\[data-screen="settings"\] \.view\.main \{[^}]*left: -100%;/);
  assert.match(source, /ha-card\[data-screen="settings"\] \.view\.settings \{[^}]*left: 0;/);
  assert.doesNotMatch(source, /clip-path:/);
  assert.doesNotMatch(source, /\.view[^}]*translateX/);
  assert.doesNotMatch(source, /will-change: transform/);
});

test("card frame and picker share radius geometry and respect border config", () => {
  assert.match(source, /--card-frame-radius: 28px;/);
  assert.match(source, /--card-frame-border-width: 1px;/);
  assert.match(source, /ha-card\.noborder \{[^}]*--card-frame-border-width: 0px;/);
  assert.match(source, /border-radius: var\(--card-frame-radius\);/);
  assert.match(source, /--ha-card-border-radius: var\(--card-frame-radius\);/);
  assert.match(source, /\.frame \{[^}]*border: var\(--card-frame-border-width\) solid rgba\(255,255,255,\.14\); border-radius: var\(--card-frame-radius\);/);
  assert.match(source, /\.picker \{[^}]*border-radius: calc\(var\(--card-frame-radius\) - var\(--card-frame-border-width\)\); overflow: hidden;/);
  assert.match(source, /--ha-card-background: transparent;/);
  assert.match(source, /--ha-card-border-width: 0px;/);
  assert.match(source, /--ha-card-border-color: transparent;/);
  assert.match(source, /--ha-card-box-shadow: none;/);
  assert.match(source, /--ha-card-backdrop-filter: none;/);
  assert.doesNotMatch(source, /ha-card::after/);
  assert.doesNotMatch(source, /\.surface \{/);
  const frameStart = source.indexOf('<div class="frame">');
  const viewsStart = source.indexOf('<div class="views">');
  const pickerStart = source.indexOf('<div class="picker" id="picker"');
  const cardEnd = source.indexOf('</ha-card>');
  assert.ok(frameStart >= 0);
  assert.ok(viewsStart > frameStart);
  assert.ok(pickerStart > viewsStart);
  assert.ok(pickerStart < cardEnd);
  assert.match(source, /\.srows \{[^}]*display: flex;[^}]*justify-content: center;/);
  assert.doesNotMatch(source, /\.srows \{[^}]*overflow(?:-y)?:/);
  assert.doesNotMatch(source, /\.srows::-webkit-scrollbar/);
});

test("main layout uses non-transform centering", () => {
  assert.match(source, /\.info \{[^}]*margin-left: -22%;/);
  assert.match(source, /\.actions \{[^}]*margin-left: calc\(var\(--action-width, 44%\) \/ -2\);/);
  assert.doesNotMatch(source, /\.stitle \{[^}]*transform:/);
});
