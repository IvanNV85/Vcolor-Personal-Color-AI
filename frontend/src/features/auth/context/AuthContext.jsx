import { createContext, useContext, useState, useCallback } from 'react';
import { STORAGE_KEYS, readStorage, writeStorage, removeStorage } from '../../../utils/storage';

const AuthContext = createContext(null);

const DEFAULT_AVATAR = '/assets/images/portraits/thao_linh_soft_autumn.jpg';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.SESSION, null);
    return saved && saved.email ? saved : null;
  });

  const [profile, setProfile] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.PROFILE, {});
    return {
      name: saved?.name || 'Nguyễn Thảo Linh',
      email: saved?.email || '',
      seasonId: saved?.seasonId || 'soft-autumn',
      seasonName: saved?.seasonName || 'Thu Dịu Nhẹ (Soft Autumn)',
      undertone: saved?.undertone || 'Warm Neutral (Ấm Trung Tính)',
      portraitUrl: saved?.portraitUrl || DEFAULT_AVATAR,
      ...saved,
    };
  });

  const persistSession = useCallback((userData) => {
    const sessionObj = {
      name: userData.name,
      email: userData.email,
      loggedInAt: new Date().toISOString(),
    };
    writeStorage(STORAGE_KEYS.SESSION, sessionObj);
    setUser(sessionObj);

    setProfile((prev) => {
      const next = { ...prev, name: userData.name, email: userData.email };
      writeStorage(STORAGE_KEYS.PROFILE, next);
      return next;
    });
  }, []);

  const login = useCallback(
    ({ email, password }) => {
      const normalizedEmail = email.trim().toLowerCase();
      if (!normalizedEmail || !normalizedEmail.includes('@')) {
        return { ok: false, error: 'Vui lòng nhập địa chỉ email hợp lệ.' };
      }
      if (!password || password.length < 6) {
        return { ok: false, error: 'Mật khẩu cần có ít nhất 6 ký tự.' };
      }

      const accounts = readStorage(STORAGE_KEYS.ACCOUNTS, []);
      const matched = accounts.find(
        (acc) => acc.email === normalizedEmail && acc.password === password
      );

      if (accounts.length > 0 && !matched && normalizedEmail !== 'demo@vcolor.vn') {
        const emailExists = accounts.some((acc) => acc.email === normalizedEmail);
        if (emailExists) {
          return { ok: false, error: 'Mật khẩu chưa chính xác. Vui lòng kiểm tra lại.' };
        }
      }

      const nextUser = matched || {
        name:
          normalizedEmail === 'demo@vcolor.vn'
            ? 'Nguyễn Thảo Linh'
            : normalizedEmail.split('@')[0],
        email: normalizedEmail,
      };

      persistSession(nextUser);
      return { ok: true, user: nextUser };
    },
    [persistSession]
  );

  const register = useCallback(
    ({ name, email, password, confirmPassword, agreeTerms }) => {
      const trimmedName = name.trim();
      const normalizedEmail = email.trim().toLowerCase();

      if (trimmedName.length < 2) {
        return { ok: false, error: 'Vui lòng nhập họ và tên của bạn.' };
      }
      if (!normalizedEmail || !normalizedEmail.includes('@')) {
        return { ok: false, error: 'Vui lòng nhập địa chỉ email hợp lệ.' };
      }
      if (!password || password.length < 6) {
        return { ok: false, error: 'Mật khẩu cần tối thiểu 6 ký tự.' };
      }
      if (password !== confirmPassword) {
        return { ok: false, error: 'Mật khẩu nhập lại không khớp.' };
      }
      if (!agreeTerms) {
        return { ok: false, error: 'Bạn cần đồng ý với Điều khoản dịch vụ để đăng ký.' };
      }

      const accounts = readStorage(STORAGE_KEYS.ACCOUNTS, []);
      if (accounts.some((acc) => acc.email === normalizedEmail)) {
        return {
          ok: false,
          error: 'Email này đã được đăng ký. Bạn hãy chuyển sang tab Đăng Nhập.',
        };
      }

      const newUser = { name: trimmedName, email: normalizedEmail, password };
      writeStorage(STORAGE_KEYS.ACCOUNTS, [...accounts, newUser]);
      persistSession(newUser);
      return { ok: true, user: newUser };
    },
    [persistSession]
  );

  const socialLogin = useCallback(
    (provider) => {
      const demoUser = {
        name: 'Nguyễn Thảo Linh',
        email: `user.${provider.toLowerCase()}@vcolor.vn`,
      };
      persistSession(demoUser);
      return { ok: true, user: demoUser };
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    removeStorage(STORAGE_KEYS.SESSION);
    setUser(null);
  }, []);

  const updateProfile = useCallback((patch) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      writeStorage(STORAGE_KEYS.PROFILE, next);
      return next;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isAuthenticated: Boolean(user),
        login,
        register,
        socialLogin,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
