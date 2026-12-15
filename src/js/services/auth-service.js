import { storage } from '../storage/indexeddb-adapter.js';

const SESSION_KEY = 'currentSession';
const REMEMBER_KEY = 'rememberedLogin';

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

  async signUp({ firstName, lastName, username, password, confirmPassword }) {
    const cleanFirst = firstName.trim();
    const cleanLast = lastName.trim();
    const cleanUsername = username.trim().toLowerCase();

    if (!cleanFirst) {
      throw new Error('اسمت رو ننوشتی! لطفاً نامت رو وارد کن.');
    }
    if (!cleanLast) {
      throw new Error('نام خانوادگیت یادت رفت! لطفاً این قسمت رو هم پر کن.');
    }
    if (!cleanUsername || cleanUsername.length < 2) {
      throw new Error('نام کاربری باید حداقل ۲ کاراکتر باشه تا بتونیم بشناسیمت!');
    }
    if (!password || password.length < 6) {
      throw new Error('رمز عبورت کوتاهه! حداقل ۶ کاراکتر براش انتخاب کن.');
    }
    if (password !== confirmPassword) {
      throw new Error('رمز عبور و تکرارش با هم یکی نیستن! یه بار دیگه چک کن.');
    }

    const existingUsers = await storage.getAllRecords('users');
    if (existingUsers.some((u) => u.username === cleanUsername)) {
      throw new Error('ای وای! این نام کاربری قبلاً انتخاب شده. یه نام کاربری دیگه انتخاب کن.');
    }

    const salt = generateSalt();
    const passwordHash = await sha256Hex(`${salt}:${password}`);
    const userId = generateId();
    const now = new Date().toISOString();

    const user = {
      id: userId,
      username: cleanUsername,
      role: 'user',
      salt,
      passwordHash,
      createdAt: now,
    };

    const profile = {
      userId,
      firstName: cleanFirst,
      lastName: cleanLast,
      fullName: `${cleanFirst} ${cleanLast}`,
      username: cleanUsername,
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
      value: { userId, username: cleanUsername, role: 'user', loggedInAt: now },
    });

    return { userId, username: cleanUsername, role: 'user' };
  },

  async getRememberedLogin() {
    const record = await storage.getRecord('meta', REMEMBER_KEY);
    return record?.value || null;
  },

  async signIn({ username, password, rememberMe = false }) {
    const cleanUsername = username.trim().toLowerCase();
    if (!cleanUsername || !password) {
      throw new Error('نام کاربری و رمز عبورت رو وارد کن تا بریم تو!');
    }

    const users = await storage.getAllRecords('users');
    const user = users.find((u) => u.username === cleanUsername);
    if (!user) {
      throw new Error('حسابی با این نام کاربری پیدا نشد! مطمئنی درست نوشتی؟');
    }

    const hash = await sha256Hex(`${user.salt}:${password}`);
    if (hash !== user.passwordHash) {
      throw new Error('رمز عبورت اشتباهه! دوباره امتحان کن.');
    }

    const session = {
      userId: user.id,
      username: user.username,
      role: user.role,
      loggedInAt: new Date().toISOString(),
    };
    await storage.putRecord('meta', { key: SESSION_KEY, value: session });
    await storage.putRecord('meta', {
      key: REMEMBER_KEY,
      value: rememberMe ? { username: cleanUsername, password } : null,
    });
    return session;
  },

  async signOut() {
    await storage.putRecord('meta', { key: SESSION_KEY, value: null });
  },

  async getMyProfile() {
    const session = await this.getCurrentSession();
    if (!session) throw new Error('نشست کاربری فعال نیست؛ دوباره وارد شو.');
    return storage.getRecord('profiles', session.userId);
  },

  async updateMyProfile(updates) {
    const session = await this.getCurrentSession();
    if (!session) throw new Error('نشست کاربری فعال نیست؛ دوباره وارد شو.');

    const existing = await storage.getRecord('profiles', session.userId);
    const nextFirst = updates.firstName ?? existing?.firstName ?? '';
    const nextLast = updates.lastName ?? existing?.lastName ?? '';
    const next = {
      ...existing,
      ...updates,
      firstName: nextFirst,
      lastName: nextLast,
      fullName: `${nextFirst} ${nextLast}`.trim(),
      userId: session.userId,
      username: session.username,
      role: session.role,
      updatedAt: new Date().toISOString(),
    };
    await storage.putRecord('profiles', next);
    await storage.enqueueSync({ table: 'profiles', action: 'upsert', userId: session.userId });
    return next;
  },

  async getMyPreferences() {
    const session = await this.getCurrentSession();
    if (!session) throw new Error('نشست کاربری فعال نیست؛ دوباره وارد شو.');
    return storage.getRecord('preferences', session.userId);
  },

  async updateMyPreferences(updates) {
    const session = await this.getCurrentSession();
    if (!session) throw new Error('نشست کاربری فعال نیست؛ دوباره وارد شو.');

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
    if (!session) throw new Error('نشست کاربری فعال نیست؛ دوباره وارد شو.');
    const [profile, preferences] = await Promise.all([
      this.getMyProfile(),
      this.getMyPreferences(),
    ]);
    return {
      exportedAt: new Date().toISOString(),
      version: '0.2.1',
      username: session.username,
      profile,
      preferences,
    };
  },

  async importMyData(payload) {
    const session = await this.getCurrentSession();
    if (!session) throw new Error('نشست کاربری فعال نیست؛ دوباره وارد شو.');
    if (!payload || typeof payload !== 'object') {
      throw new Error('فایل پشتیبان معتبر نیست!');
    }
    if (payload.profile) {
      await this.updateMyProfile(payload.profile);
    }
    if (payload.preferences) {
      await this.updateMyPreferences(payload.preferences);
    }
  },
};
