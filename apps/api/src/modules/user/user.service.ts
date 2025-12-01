import {
  Injectable,
  ConflictException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { UserRepository } from './user.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { User, UserRole, UserStatus } from '@prisma/client';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async create(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    const { username, email, password, nickname, bio } = createUserDto;

    // Check if username already exists
    const existingUsername = await this.userRepository.findByUsername(username);
    if (existingUsername) {
      throw new ConflictException('Username already exists');
    }

    // Check if email already exists
    const existingEmail = await this.userRepository.findByEmail(email);
    if (existingEmail) {
      throw new ConflictException('Email already exists');
    }

    // Create user (password will be hashed in auth service)
    const user = await this.userRepository.create({
      username,
      email,
      password, // Will be hashed before calling this
      nickname,
      bio,
      role: UserRole.USER,
      status: UserStatus.ACTIVE,
    });

    return this.toResponseDto(user);
  }

  async findById(id: string): Promise<UserResponseDto> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    if (user.status === UserStatus.DELETED) {
      throw new NotFoundException('User not found');
    }
    return this.toResponseDto(user);
  }

  async findByUsername(username: string): Promise<User | null> {
    return this.userRepository.findByUsername(username);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findByEmail(email);
  }

  async findMany(params: {
    skip?: number;
    take?: number;
    role?: UserRole;
    status?: UserStatus;
    search?: string;
  }): Promise<{ users: UserResponseDto[]; total: number }> {
    const { skip = 0, take = 20, role, status, search } = params;

    const where: any = {};

    if (role) {
      where.role = role;
    }

    if (status) {
      where.status = status;
    } else {
      // By default, exclude deleted users
      where.status = { not: UserStatus.DELETED };
    }

    if (search) {
      where.OR = [
        { username: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { nickname: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [users, total] = await Promise.all([
      this.userRepository.findMany({
        skip,
        take,
        where,
        orderBy: { createdAt: 'desc' },
      }),
      this.userRepository.count(where),
    ]);

    return {
      users: users.map((user) => this.toResponseDto(user)),
      total,
    };
  }

  async update(
    id: string,
    updateUserDto: UpdateUserDto,
    currentUserId: string,
    currentUserRole: UserRole,
  ): Promise<UserResponseDto> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Users can only update their own profile unless they are MANAGER or ROOT
    if (
      id !== currentUserId &&
      currentUserRole !== UserRole.MANAGER &&
      currentUserRole !== UserRole.ROOT
    ) {
      throw new ForbiddenException(
        'You do not have permission to update this user',
      );
    }

    const updatedUser = await this.userRepository.update(id, updateUserDto);
    return this.toResponseDto(updatedUser);
  }

  async updateRole(
    id: string,
    role: UserRole,
    currentUserRole: UserRole,
  ): Promise<UserResponseDto> {
    // Only ROOT can change roles
    if (currentUserRole !== UserRole.ROOT) {
      throw new ForbiddenException(
        'You do not have permission to change user roles',
      );
    }

    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const updatedUser = await this.userRepository.updateRole(id, role);
    return this.toResponseDto(updatedUser);
  }

  async updateStatus(
    id: string,
    status: UserStatus,
    currentUserRole: UserRole,
  ): Promise<UserResponseDto> {
    // Only MANAGER and ROOT can change status
    if (
      currentUserRole !== UserRole.MANAGER &&
      currentUserRole !== UserRole.ROOT
    ) {
      throw new ForbiddenException(
        'You do not have permission to change user status',
      );
    }

    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const updatedUser = await this.userRepository.updateStatus(id, status);
    return this.toResponseDto(updatedUser);
  }

  async delete(id: string, currentUserRole: UserRole): Promise<void> {
    // Only ROOT can permanently delete users
    if (currentUserRole !== UserRole.ROOT) {
      throw new ForbiddenException(
        'You do not have permission to delete users',
      );
    }

    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.userRepository.delete(id);
  }

  async softDelete(
    id: string,
    currentUserId: string,
    currentUserRole: UserRole,
  ): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Users can delete their own account, MANAGER and ROOT can delete others
    if (
      id !== currentUserId &&
      currentUserRole !== UserRole.MANAGER &&
      currentUserRole !== UserRole.ROOT
    ) {
      throw new ForbiddenException(
        'You do not have permission to delete this user',
      );
    }

    await this.userRepository.softDelete(id);
  }

  async updateLastLogin(id: string): Promise<void> {
    await this.userRepository.updateLastLogin(id);
  }

  private toResponseDto(user: User): UserResponseDto {
    return plainToInstance(UserResponseDto, user, {
      excludeExtraneousValues: false,
    });
  }
}
