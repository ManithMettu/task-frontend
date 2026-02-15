import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { api } from '../../api/client';
import type { User } from '../../types';

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

const token = localStorage.getItem('token');
const initialState: AuthState = {
  user: null,
  token,
  loading: !!token,
  error: null,
};

export const fetchMe = createAsyncThunk('auth/me', async (_, { rejectWithValue }) => {
  const { data, error } = await api.get<{ user: User }>('/auth/me');
  if (error) return rejectWithValue(error);
  return data!.user;
});

export const register = createAsyncThunk(
  'auth/register',
  async (
    payload: { name: string; email: string; password: string },
    { rejectWithValue }
  ) => {
    const { data, error } = await api.post<{ token: string; user: User }>(
      '/auth/register',
      payload
    );
    if (error) return rejectWithValue(error);
    if (data) {
      localStorage.setItem('token', data.token);
      return { user: data.user, token: data.token };
    }
    return rejectWithValue('Unknown error');
  }
);

export const login = createAsyncThunk(
  'auth/login',
  async (
    payload: { email: string; password: string },
    { rejectWithValue }
  ) => {
    const { data, error } = await api.post<{ token: string; user: User }>(
      '/auth/login',
      payload
    );
    if (error) return rejectWithValue(error);
    if (data) {
      localStorage.setItem('token', data.token);
      return { user: data.user, token: data.token };
    }
    return rejectWithValue('Unknown error');
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.error = null;
      localStorage.removeItem('token');
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMe.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchMe.fulfilled, (s, a: PayloadAction<User>) => {
        s.loading = false;
        s.user = a.payload;
      })
      .addCase(fetchMe.rejected, (s) => {
        s.loading = false;
        s.user = null;
        s.token = null;
        localStorage.removeItem('token');
      })
      .addCase(register.fulfilled, (s, a: PayloadAction<{ user: User; token: string }>) => {
        s.user = a.payload.user;
        s.token = a.payload.token;
        s.error = null;
      })
      .addCase(register.rejected, (s, a) => {
        s.error = (a.payload as string) || 'Registration failed';
      })
      .addCase(login.fulfilled, (s, a: PayloadAction<{ user: User; token: string }>) => {
        s.user = a.payload.user;
        s.token = a.payload.token;
        s.error = null;
      })
      .addCase(login.rejected, (s, action) => {
        s.error = (action.payload as string) || 'Login failed';
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
