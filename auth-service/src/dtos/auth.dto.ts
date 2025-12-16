export interface IUser {
  name: string;
  email: string;
  password: string;
  role: "admin" | "instructor" | "student";
  isActive: boolean;
  isEmailVerified: boolean;
  lastLoginAt?: Date;
  loginAttempts: number;
  lockUntil?: Date;
  deletedAt?: Date | null;
  createdBy?: string;
  updatedBy?: string;
}

export type Role = "admin" | "instructor" | "student";