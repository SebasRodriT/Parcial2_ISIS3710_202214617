import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import { UserService } from './user.service';
import { AssignRolesDto } from './user.dto/user.dto';
import { Roles } from '../auth/roles.decorator/roles.decorator';

interface AuthenticatedRequest extends Request {
  user: { userId: string; email: string; roles: string[] };
}

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  getMe(@Req() req: AuthenticatedRequest) {
    return this.userService.getProfile(req.user.userId);
  }

  @Get()
  @Roles('admin')
  list() {
    return this.userService.listAll();
  }

  @Patch(':id/roles')
  @Roles('admin')
  assignRoles(@Param('id') id: string, @Body() dto: AssignRolesDto) {
    return this.userService.assignRoles(id, dto.roles);
  }
}
