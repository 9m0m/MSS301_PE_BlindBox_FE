export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string;
  role: number; // 1 = Admin, 0 = Customer
  isActive: boolean;
}

export interface User {
  username: string;
  role: number;
  isActive: boolean;
}

export enum UserRole {
  CUSTOMER = 0,
  ADMIN = 1,
}
