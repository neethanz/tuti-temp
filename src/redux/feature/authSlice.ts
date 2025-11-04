import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  email: string;
  name?: string;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  loading: true,
  error: null,
};

// Mock authentication functions (replace with your actual auth logic)
const mockAuth = {
  signIn: async (email: string, password: string): Promise<{ user: User | null; error: string | null }> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock validation - replace with real authentication
    if (email === 'test@example.com' && password === 'password') {
      const user: User = {
        id: '1',
        email: 'test@example.com',
        name: 'Test User'
      };
      
      // Store in AsyncStorage
      await AsyncStorage.setItem('auth_user', JSON.stringify(user));
      
      return { user, error: null };
    }
    
    return { user: null, error: 'Invalid email or password' };
  },
  
  signUp: async (email: string, password: string): Promise<{ user: User | null; error: string | null }> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock user creation
    const user: User = {
      id: Date.now().toString(),
      email,
      name: email.split('@')[0]
    };
    const session = 'mock-jwt-token';
    
    await AsyncStorage.setItem('auth_user', JSON.stringify(user));
    await AsyncStorage.setItem('auth_session', session);
    
    return { user, error: null };
  },
  
  signOut: async (): Promise<{ error: string | null }> => {
    await AsyncStorage.removeItem('auth_user');
    await AsyncStorage.removeItem('auth_session');
    return { error: null };
  },
  
  getSession: async (): Promise<{ user: User | null; session: string | null }> => {
    const userStr = await AsyncStorage.getItem('auth_user');
    const session = await AsyncStorage.getItem('auth_session');
    
    if (userStr && session) {
      return {
        user: JSON.parse(userStr),
        session
      };
    }
    
    return { user: null, session: null };
  }
};

// Async thunks for auth operations
export const signIn = createAsyncThunk(
  'auth/signIn',
  async ({ email, password }: { email: string; password: string }) => {
    const { user, error } = await mockAuth.signIn(email, password);
    if (error) throw new Error(error);
    return { user };
  }
);

export const signUp = createAsyncThunk(
  'auth/signUp',
  async ({ email, password }: { email: string; password: string }) => {
    const { user, error } = await mockAuth.signUp(email, password);
    if (error) throw new Error(error);
    return { user };
  }
);

export const signOut = createAsyncThunk('auth/signOut', async () => {
  const { error } = await mockAuth.signOut();
  if (error) throw new Error(error);
});

export const initializeAuth = createAsyncThunk(
  'auth/initialize',
  async () => {
    const { user } = await mockAuth.getSession();
    return { user };
  }
);

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setSession: (state, action) => {
      state.session = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Initialize auth
      .addCase(initializeAuth.pending, (state) => {
        state.loading = true;
      })
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
      })
      .addCase(initializeAuth.rejected, (state) => {
        state.loading = false;
      })
      // Sign in
      .addCase(signIn.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signIn.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
      })
      .addCase(signIn.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Sign in failed';
      })
      // Sign up
      .addCase(signUp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signUp.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
          })
      .addCase(signUp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Sign up failed';
      })
      // Sign out
      .addCase(signOut.fulfilled, (state) => {
        state.user = null;
      });
  },
});

export const { setUser, clearError } = authSlice.actions;

export default authSlice.reducer;
