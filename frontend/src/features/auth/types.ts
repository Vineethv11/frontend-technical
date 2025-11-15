export interface User {
  name: string;
  email: string;
  role: string;
}

export interface LoginResponse {
  Data: User;
  token: string;
}

export interface VerifyResponse {
  data: User;
  AccessToken: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}
