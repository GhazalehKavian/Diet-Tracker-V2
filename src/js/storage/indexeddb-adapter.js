import { StorageAdapter } from './storage-adapter.js';

const DB_NAME = 'DietTrackerV2DB';
const DB_VERSION = 2;
const STORES = {
  users: 'id',
  profiles: 'userId',
  preferences: 'userId',
  meta: 'key',
};

/**
 * Offline-first IndexedDB adapter with automatic Sync Queue and localStorage fallback.
 */
export class IndexedDBAdapter extends StorageAdapter {
  constructor() {
    super();
    this.dbPromise = null;
    this.useMemoryFallback = typeof window === 'undefined' || !('indexedDB' in window);
    this.fallbackPrefix = 'diet_v2_idb_fallback';
  }

  async getMode() {
    return this.useMemoryFallback ? 'local-fallback' : 'indexeddb-offline';
  }

  async _openDB() {
    if (this.useMemoryFallback) return null;
    if (this.dbPromise) return this.dbPromise;

    this.dbPromise = new Promise((resolve) => {
      try {
        const request = window.indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = (event) => {
          const db = event.target.result;
          for (const [name, keyPath] of Object.entries(STORES)) {
            if (!db.objectStoreNames.contains(name)) {
              const store = db.createObjectStore(name, { keyPath });
              if (name === 'users') {
                store.createIndex('username', 'username', { unique: true });
              }
            }
          }
          if (!db.objectStoreNames.contains('sync_queue')) {
            db.createObjectStore('sync_queue', { keyPath: 'id', autoIncrement: true });
          }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => {
          this.useMemoryFallback = true;
          resolve(null);
        };
      } catch {
        this.useMemoryFallback = true;
        resolve(null);
      }
    });

    return this.dbPromise;
  }

  _fallbackKey(store) {
    return `${this.fallbackPrefix}:${store}`;
  }

  _readFallbackStore(store) {
    const raw = window.localStorage.getItem(this._fallbackKey(store));
    return raw ? JSON.parse(raw) : [];
  }

  _writeFallbackStore(store, items) {
    window.localStorage.setItem(this._fallbackKey(store), JSON.stringify(items));
  }

  async getRecord(store, key) {
    const db = await this._openDB();
    if (!db) {
      const keyField = STORES[store] || 'id';
      return this._readFallbackStore(store).find((item) => item[keyField] === key) || null;
    }

    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async putRecord(store, record) {
    const db = await this._openDB();
    if (!db) {
      const keyField = STORES[store] || 'id';
      const items = this._readFallbackStore(store);
      const idx = items.findIndex((item) => item[keyField] === record[keyField]);
      if (idx >= 0) items[idx] = record;
      else items.push(record);
      this._writeFallbackStore(store, items);
      return record;
    }

    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, 'readwrite');
      const req = tx.objectStore(store).put(record);
      req.onsuccess = () => resolve(record);
      req.onerror = () => reject(req.error);
    });
  }

  async getAllRecords(store) {
    const db = await this._openDB();
    if (!db) return this._readFallbackStore(store);

    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async enqueueSync(operation) {
    const entry = {
      ...operation,
      queuedAt: new Date().toISOString(),
      status: 'pending',
    };
    const db = await this._openDB();
    if (!db) {
      const items = this._readFallbackStore('sync_queue');
      items.push({ ...entry, id: Date.now() });
      this._writeFallbackStore('sync_queue', items);
      return entry;
    }

    return new Promise((resolve, reject) => {
      const tx = db.transaction('sync_queue', 'readwrite');
      const req = tx.objectStore('sync_queue').add(entry);
      req.onsuccess = () => resolve(entry);
      req.onerror = () => reject(req.error);
    });
  }

  async getPendingSyncCount() {
    const all = await this.getAllRecords('sync_queue');
    return all.filter((item) => item.status === 'pending').length;
  }
}

export const storage = new IndexedDBAdapter();
