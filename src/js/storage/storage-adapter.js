/**
 * Base storage interface separating business logic from persistence.
 * Concrete adapters (LocalStorage/IndexedDB or Supabase) implement these methods.
 */
export class StorageAdapter {
  /** @returns {Promise<string>} */
  async getMode() {
    throw new Error('getMode() must be implemented by a concrete adapter');
  }

  /**
   * @param {string} _key
   * @returns {Promise<unknown>}
   */
  async getItem(_key) {
    throw new Error('getItem() must be implemented by a concrete adapter');
  }

  /**
   * @param {string} _key
   * @param {unknown} _value
   * @returns {Promise<void>}
   */
  async setItem(_key, _value) {
    throw new Error('setItem() must be implemented by a concrete adapter');
  }
}

/**
 * Browser-local storage adapter for offline-first operation without backend setup.
 */
export class LocalStorageAdapter extends StorageAdapter {
  constructor(namespace = 'diet_tracker_v2') {
    super();
    this.namespace = namespace;
  }

  async getMode() {
    return 'local-offline';
  }

  async getItem(key) {
    const raw = window.localStorage.getItem(`${this.namespace}:${key}`);
    return raw ? JSON.parse(raw) : null;
  }

  async setItem(key, value) {
    window.localStorage.setItem(`${this.namespace}:${key}`, JSON.stringify(value));
  }
}
