// ─────────────────────────────────────────────────────────────
//  user.types.ts — shared TypeScript type definitions
// ─────────────────────────────────────────────────────────────

export type Gender = 'Male' | 'Female' | 'Other';

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber?: string;
  dateOfBirth: string;   // ISO date string "YYYY-MM-DD"
  gender: Gender;
}

export interface RegisterResponse {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  dateOfBirth: string;
  gender: Gender;
  createdAt: string;
  isActive: boolean;
}

export interface ApiResponse<T> {
  status: boolean;
  message: string;
  data?: T;
  errors?: string[];
}
