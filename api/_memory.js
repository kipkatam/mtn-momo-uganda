export const GATE_TTL = 3600; // seconds

const store = globalThis.__gateStore || (globalThis.__gateStore = new Map());

export const memory = {
  async get(key) {
    const entry = store.get(key);
    if (!entry) return null;
    if (entry.expiresAt <= Date.now()) {
      store.delete(key);
      return null;
    }
    return entry.value;
  },

  async set(key, value, options = {}) {
    const ttlSeconds = options.ex || GATE_TTL;
    store.set(key, {
      value,
      expiresAt: Date.now() + ttlSeconds * 1000,
    });
  },

  async del(key) {
    store.delete(key);
  },
};
