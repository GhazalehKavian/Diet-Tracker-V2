/**
 * Base storage interface separating business logic from persistence.
 * Concrete adapters (IndexedDB offline-first or Supabase/REST) implement these methods.
 */
export class StorageAdapter {
  async getMode() {
    throw new Error('getMode() must be implemented by a concrete adapter');
  }

  async getRecord(_store, _key) {
    throw new Error('getRecord() must be implemented by a concrete adapter');
  }

  async putRecord(_store, _record) {
    throw new Error('putRecord() must be implemented by a concrete adapter');
  }

  async getAllRecords(_store) {
    throw new Error('getAllRecords() must be implemented by a concrete adapter');
  }

  async enqueueSync(_operation) {
    throw new Error('enqueueSync() must be implemented by a concrete adapter');
  }
}
