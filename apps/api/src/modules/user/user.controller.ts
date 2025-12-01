import {
  Controller,
  Get,
  Put,
  Delete,
  Param,
  Query,
  Body,
  UseGuards,
  ParseIntPipe,
  DefaultValuePipe,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User, UserRole, UserStatus } from '@prisma/client';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @Roles(UserRole.MANAGER, UserRole.ROOT)
  async findAll(
    @Query('skip', new DefaultValuePipe(0), ParseIntPipe) skip: number,
    @Query('take', new DefaultValuePipe(20), ParseIntPipe) take: number,
    @Query('search') search?: string,
    @Query('role') role?: UserRole,
    @Query('status') status?: UserStatus,
  ) {
    return this.userService.findMany({
      skip,
      take,
      search,
      role,
      status,
    });
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @CurrentUser() currentUser: User) {
    // Users can view their own profile, MANAGER and ROOT can view any profile
    if (
      id !== currentUser.id &&
      currentUser.role !== UserRole.MANAGER &&
      currentUser.role !== UserRole.ROOT
    ) {
      throw new Error('You do not have permission to view this user');
    }
    return this.userService.findById(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.userService.update(
      id,
      updateUserDto,
      currentUser.id,
      currentUser.role,
    );
  }

  @Put(':id/role')
  @Roles(UserRole.ROOT)
  async updateRole(
    @Param('id') id: string,
    @Body('role') role: UserRole,
    @CurrentUser() currentUser: User,
  ) {
    return this.userService.updateRole(id, role, currentUser.role);
  }

  @Put(':id/status')
  @Roles(UserRole.MANAGER, UserRole.ROOT)
  async updateStatus(
    @Param('id') id: string,
    @Body('status') status: UserStatus,
    @CurrentUser() currentUser: User,
  ) {
    return this.userService.updateStatus(id, status, currentUser.role);
  }

  @Delete(':id')
  @Roles(UserRole.ROOT)
  async delete(@Param('id') id: string, @CurrentUser() currentUser: User) {
    await this.userService.delete(id, currentUser.role);
    return { message: 'User deleted successfully' };
  }

  @Delete(':id/soft')
  async softDelete(@Param('id') id: string, @CurrentUser() currentUser: User) {
    await this.userService.softDelete(id, currentUser.id, currentUser.role);
    return { message: 'User account deactivated successfully' };
  }
}
