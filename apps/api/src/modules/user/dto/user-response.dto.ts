import { UserRole, UserStatus } from '@luminaoj/types';
import { Exclude } from 'class-transformer';

export class UserResponseDto {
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

  @Exclude()
  password: string;

  constructor(partial: Partial<UserResponseDto>) {
    Object.assign(this, partial);
  }
}
