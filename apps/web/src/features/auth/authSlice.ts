import { createSlice } from '@reduxjs/toolkit';

const loadAuthFromStorage = () => {
  if (typeof window === 'undefined') return { user: null, accessToken: '' };
  try {
    const stored = localStorage.getItem('auth');
    if (stored) {
      const parsed = JSON.parse(stored);
      return { user: parsed.user || null, accessToken: parsed.accessToken || '' };
    }
    return { user: null, accessToken: '' };
  } catch {
    return { user: null, accessToken: '' };
  }
};

const saveAuthToStorage = (user: any, accessToken: string) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('auth', JSON.stringify({ user, accessToken }));
  } catch {
    // Ignore storage errors
  }
};

const authSlice = createSlice({
  name: 'auth',
  initialState: loadAuthFromStorage() as {
    user: null | { id: string; name: string; email: string; role: string };
    accessToken: string;
  },
  reducers: {
    setCredentials(state, action) {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      saveAuthToStorage(action.payload.user, action.payload.accessToken);
    },
    logout(state) {
      state.user = null;
      state.accessToken = '';
      localStorage.removeItem('auth');
    }
  }
});

export const { setCredentials, logout } = authSlice.actions;
export const authReducer = authSlice.reducer;
