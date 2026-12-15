import { storage } from '../storage/indexeddb-adapter.js';

const SESSION_KEY = 'currentSession';

/**
 * Generates a cryptographic hex hash for local password verification.
 * @param {string} value
 * @returns {Promise<string>}
 */
async function sha256Hex(value) {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function generateSalt() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function generateId() {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return `user_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Handles multi-user authentication, session state, and isolated per-user data access.
 */
export const AuthService = {
  async getCurrentSession() {
    const record = await storage.getRecord('meta', SESSION_KEY);
    return record?.value || null;
  },

  async signUp({ fullName, email, password }) {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = fullName.trim();

    if (!cleanName) throw new Error('لطفاً نام و نام خانوادگی خود را وارد کنید.');
    if (!cleanEmail || !cleanEmail.includes('@')) {
      throw new Error('لطفاً یک ایمیل معتبر وارد کنید.');
    }
    if (!password || password.length < 6) {
      throw new Error('رمز عبور باید حداقل ۶ کاراکتر باشد.');
    }

    const existingUsers = await storage.getAllRecords('users');
    if (existingUsers.some((u) => u.email === cleanEmail)) {
      throw new Error('این ایمیل قبلاً ثبت شده است. لطفاً وارد شوید.');
    }

    const salt = generateSalt();
    const passwordHash = await sha256Hex(`${salt}:${password}`);
    const userId = generateId();
    const now = new Date().toISOString();

    const user = {
      id: userId,
      email: cleanEmail,
      role: 'user',
      salt,
      passwordHash,
      createdAt: now,
    };

    const profile = {
      userId,
      fullName: cleanName,
      role: 'user',
      gender: '',
      birthDate: '',
      heightCm: '',
      currentWeightKg: '',
      targetWeightKg: '',
      dietGoal: 'healthy_lifestyle',
      goalNotes: '',
      updatedAt: now,
    };

    const preferences = {
      userId,
      likes: [],
      dislikes: [],
      allergies: [],
      medications: [],
      dailyRoutine: {
        wakeTime: '07:00',
        sleepTime: '23:00',
        workoutDays: '',
        notes: '',
      },
      updatedAt: now,
    };

    await storage.putRecord('users', user);
    await storage.putRecord('profiles', profile);
    await storage.putRecord('preferences', preferences);
    await storage.enqueueSync({ table: 'profiles', action: 'upsert', userId });
    await storage.putRecord('meta', {
      key: SESSION_KEY,
      value: { userId, email: cleanEmail, role: 'user', loggedInAt: now },
    });

    return { userId, email: cleanEmail, role: 'user' };
  },

  async signIn({ email, password }) {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      throw new Error('لطفاً ایمیل و رمز عبور را وارد کنید.');
    }

    const users = await storage.getAllRecords('users');
    const user = users.find((u) => u.email === cleanEmail);
    if (!user) {
      throw new Error('حسابی با این ایمیل پیدا نشد.');
    }

    const hash = await sha256Hex(`${user.salt}:${password}`);
    if (hash !== user.passwordHash) {
      throw new Error('رمز عبور اشتباه است.');
    }

    const session = {
      userId: user.id,
      email: user.email,
      role: user.role,
      loggedInAt: new Date().toISOString(),
    };
    await storage.putRecord('meta', { key: SESSION_KEY, value: session });
    return session;
  },

  async signOut() {
    await storage.putRecord('meta', { key: SESSION_KEY, value: null });
  },

  async getMyProfile() {
    const session = await this.getCurrentSession();
    if (!session) throw new Error('نشست کاربری فعال نیست.');
    return storage.getRecord('profiles', session.userId);
  },

  async updateMyProfile(updates) {
    const session = await this.getCurrentSession();
    if (!session) throw new Error('نشست کاربری فعال نیست.');

    const existing = await storage.getRecord('profiles', session.userId);
    const next = {
      ...existing,
      ...updates,
      userId: session.userId,
      role: session.role,
      updatedAt: new Date().toISOString(),
    };
    await storage.putRecord('profiles', next);
    await storage.enqueueSync({ table: 'profiles', action: 'upsert', userId: session.userId });
    return next;
  },

  async getMyPreferences() {
    const session = await this.getCurrentSession();
    if (!session) throw new Error('نشست کاربری فعال نیست.');
    return storage.getRecord('preferences', session.userId);
  },

  async updateMyPreferences(updates) {
    const session = await this.getCurrentSession();
    if (!session) throw new Error('نشست کاربری فعال نیست.');

    const existing = await storage.getRecord('preferences', session.userId);
    const next = {
      ...existing,
      ...updates,
      userId: session.userId,
      updatedAt: new Date().toISOString(),
    };
    await storage.putRecord('preferences', next);
    await storage.enqueueSync({ table: 'preferences', action: 'upsert', userId: session.userId });
    return next;
  },

  async exportMyData() {
    const session = await this.getCurrentSession();
    if (!session) throw new Error('نشست کاربری فعال نیست.');
    const [profile, preferences] = await Promise.all([
      this.getMyProfile(),
      this.getMyPreferences(),
    ]);
    return {
      exportedAt: new Date().toISOString(),
      version: '0.2.0',
      email: session.email,
      profile,
      preferences,
    };
  },

  async importMyData(payload) {
    const session = await this.getCurrentSession();
    if (!session) throw new Error('نشست کاربری فعال نیست.');
    if (!payload || typeof payload !== 'object') {
      throw new Error('فایل پشتیبان معتبر نیست.');
    }
    if (payload.profile) {
      await this.updateMyProfile(payload.profile);
    }
    if (payload.preferences) {
      await this.updateMyPreferences(payload.preferences);
    }
  },
};
