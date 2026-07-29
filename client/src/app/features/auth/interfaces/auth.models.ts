export interface User {
  id: string;
  name: string;
  email: string;
  college?: string;
  branch?: string;
  graduationYear?: string;
  role: 'student' | 'admin';
  avatar?: string;
  createdAt?: string;
}

export interface LoginPayload {
  email: string;
  password?: string;
  rememberMe?: boolean;
}

export interface RegisterPayload {
  name: string;
  email: string;
  college?: string;
  branch?: string;
  graduationYear?: string;
  password?: string;
  confirmPassword?: string;
  acceptTerms?: boolean;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  newPassword?: string;
  confirmPassword?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
