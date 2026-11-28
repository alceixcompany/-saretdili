import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  EmailAuthProvider, reauthenticateWithCredential, signInWithEmailAndPassword, signOut, updatePassword,
  type User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDocFromServer } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  canManageAdmins: boolean;
}

interface AuthState {
  user: User | null;
  isCheckingSession: boolean;
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  isCheckingSession: true,
  isLoading: false,
  error: null,
  successMessage: null,
  isAuthenticated: false,
};

async function getAdminUser(user: FirebaseUser): Promise<User | null> {
  const role = (await getDocFromServer(doc(db, 'admins', user.uid))).data();
  if (role?.isAdmin !== true) return null;

  const { claims } = await user.getIdTokenResult();
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName ?? (typeof role.displayName === 'string' ? role.displayName : null),
    canManageAdmins: claims.manageAdmins === true,
  };
}

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const { user } = await signInWithEmailAndPassword(auth, email.trim(), password);
      const admin = await getAdminUser(user);
      if (admin) return admin;

      await signOut(auth);
      return rejectWithValue('Bu hesabın yönetici yetkisi yok.');
    } catch {
      await signOut(auth).catch(() => undefined);
      return rejectWithValue('Giriş yapılamadı. E-posta ve şifrenizi kontrol edip tekrar deneyin.');
    }
  },
);

export const changePassword = createAsyncThunk(
  'auth/changePassword',
  async ({ currentPassword, newPassword }: { currentPassword: string; newPassword: string }, { rejectWithValue }) => {
    const user = auth.currentUser;
    if (!user?.email) return rejectWithValue('Tekrar giriş yapın.');

    try {
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, credential);
    } catch {
      return rejectWithValue('Mevcut şifrenizi kontrol edip tekrar deneyin.');
    }

    try {
      await updatePassword(user, newPassword);
      return true;
    } catch {
      return rejectWithValue('Şifre güncellenemedi. Yeni şifrenizi kontrol edip tekrar deneyin.');
    }
  },
);

export const logoutUser = createAsyncThunk('auth/logoutUser', () => signOut(auth));

export const checkAuthState = createAsyncThunk('auth/checkAuthState', async () => {
  await auth.authStateReady();
  if (!auth.currentUser) return null;

  const admin = await getAdminUser(auth.currentUser);
  if (!admin) await signOut(auth);
  return admin;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkAuthState.pending, (state) => {
        state.isCheckingSession = true;
      })
      .addCase(checkAuthState.fulfilled, (state, action) => {
        state.isCheckingSession = false;
        state.user = action.payload;
        state.isAuthenticated = !!action.payload;
      })
      .addCase(checkAuthState.rejected, (state) => {
        state.isCheckingSession = false;
        state.user = null;
        state.isAuthenticated = false;
        state.error = 'Yönetici oturumu doğrulanamadı. Tekrar giriş yapın.';
      })
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.successMessage = 'Şifreniz başarıyla güncellendi.';
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
        state.successMessage = null;
      });
  },
});

export const { clearError, clearSuccessMessage } = authSlice.actions;
export default authSlice.reducer;
