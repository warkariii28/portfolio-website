// Newer Node versions define their own `localStorage`, which is undefined unless Node is given a
// storage file, and it hides the one from jsdom. Give the tests a simple in-memory version.
if (!globalThis.localStorage) {
  const store = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
    removeItem: (key: string) => void store.delete(key),
    clear: () => store.clear(),
  });
}
