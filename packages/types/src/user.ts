/**
 * User roles in the system
 */
export enum UserRole {
  USER = "USER",
  MANAGER = "MANAGER",
  ROOT = "ROOT",
}

/**
 * User account status
 */
export enum UserStatus {
  ACTIVE = "ACTIVE",
  BANNED = "BANNED",
  DELETED = "DELETED",
}

/**
 * Base user interface
 */
export interface User {
  id: string;
  username: string;
  email: string;
  nickname?: string;
  avatar?: string;
  role: UserRole;
  status: UserStatus;
  bio?: string;
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date;
}

/**
 * User creation input
 */
export interface CreateUserInput {
  username: string;
  email: string;
  password: string;
  nickname?: string;
}

/**
 * User update input
 */
export interface UpdateUserInput {
  nickname?: string;
  avatar?: string;
  bio?: string;
}

/**
 * User profile (public facing)
 */
export interface UserProfile {
  id: string;
  username: string;
  nickname?: string;
  avatar?: string;
  bio?: string;
  role: UserRole;
  createdAt: Date;
  solvedCount: number;
  submissionCount: number;
}
