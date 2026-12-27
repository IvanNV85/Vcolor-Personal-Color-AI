import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  STORAGE_KEYS,
  readStorage,
  writeStorage,
  removeStorage,
  getAuthToken,
  setAuthToken,
  clearAuthToken,
} from '../../../utils/storage';
import { setUnauthorizedHandler } from '../../../services/apiClient';
import { loginApi, registerApi, getCurrentUserApi } from '../../../services/authService';

const AuthContext = createContext(null);

const DEFAULT_AVATAR = '/assets/images/portraits/thao_linh_soft_autumn.jpg';

function normalizeUser(apiUser) {
  if (!apiUser) return null;
  const fullName = apiUser.fullName || apiUser.name || '';
  return {
    id: apiUser.id ?? null,
    email: apiUser.email,
    fullName,
    name: fullName,
    role: apiUser.role || 'USER',
    createdAt: apiUser.createdAt || null,
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = getAuthToken();
    if (!token) return null;
    const saved = readStorage(STORAGE_KEYS.SESSION, null);
    return saved && saved.email ? normalizeUser(saved) : null;
  });

  const [isInitializing, setIsInitializing] = useState(() => Boolean(getAuthToken()));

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

  const persistSession = useCallback((apiUser, accessToken, rememberMe = true) => {
    const normalized = normalizeUser(apiUser);
    if (accessToken) {
      setAuthToken(accessToken, rememberMe);
    }
    writeStorage(STORAGE_KEYS.SESSION, normalized);
    setUser(normalized);

    setProfile((prev) => {
      const next = {
        ...prev,
        name: normalized.fullName || prev.name,
        email: normalized.email,
      };
      writeStorage(STORAGE_KEYS.PROFILE, next);
      return next;
    });

    return normalized;
  }, []);

  const logout = useCallback(() => {
    clearAuthToken();
    removeStorage(STORAGE_KEYS.SESSION);
    setUser(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      removeStorage(STORAGE_KEYS.SESSION);
      setUser(null);
    });
    return () => setUnauthorizedHandler(null);
  }, []);

  useEffect(() => {
    let active = true;
    const token = getAuthToken();
    if (!token) {
      return;
    }

    getCurrentUserApi()
      .then((apiUser) => {
        if (!active) return;
        persistSession(apiUser);
      })
      .catch(() => {
        if (!active) return;
        logout();
      })
      .finally(() => {
        if (active) setIsInitializing(false);
      });

    return () => {
      active = false;
    };
  }, [persistSession, logout]);

  const login = useCallback(
    async ({ email, password, rememberMe = true }) => {
      const normalizedEmail = email.trim().toLowerCase();
      if (!normalizedEmail || !normalizedEmail.includes('@')) {
        return { ok: false, error: 'Vui lòng nhập địa chỉ email hợp lệ.' };
      }
      if (!password) {
        return { ok: false, error: 'Vui lòng nhập mật khẩu.' };
      }

      try {
        const res = await loginApi({ email: normalizedEmail, password });
        const normalized = persistSession(res.user, res.accessToken, rememberMe);
        return { ok: true, user: normalized };
      } catch (err) {
        return {
          ok: false,
          error: err?.message || 'Email hoặc mật khẩu không chính xác.',
        };
      }
    },
    [persistSession]
  );

  const register = useCallback(
    async ({ name, email, password, confirmPassword, agreeTerms }) => {
      const trimmedName = name.trim();
      const normalizedEmail = email.trim().toLowerCase();

      if (trimmedName.length < 2 || trimmedName.length > 120) {
        return { ok: false, error: 'Họ và tên phải từ 2 đến 120 ký tự.' };
      }
      if (!normalizedEmail || !normalizedEmail.includes('@')) {
        return { ok: false, error: 'Vui lòng nhập địa chỉ email hợp lệ.' };
      }
      if (!password || password.length < 6 || password.length > 100) {
        return { ok: false, error: 'Mật khẩu phải từ 6 đến 100 ký tự.' };
      }
      if (password !== confirmPassword) {
        return { ok: false, error: 'Mật khẩu nhập lại không khớp.' };
      }
      if (!agreeTerms) {
        return { ok: false, error: 'Bạn cần đồng ý với Điều khoản dịch vụ để đăng ký.' };
      }

      try {
        const res = await registerApi({
          fullName: trimmedName,
          email: normalizedEmail,
          password,
        });
        const normalized = persistSession(res.user, res.accessToken, true);
        return { ok: true, user: normalized };
      } catch (err) {
        return {
          ok: false,
          error: err?.message || 'Đăng ký thất bại. Vui lòng thử lại.',
        };
      }
    },
    [persistSession]
  );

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
        isInitializing,
        login,
        register,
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
