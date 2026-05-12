import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './user.entity/user.entity';
import { RolesService } from '../roles/roles.service';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    private readonly rolesService: RolesService,
  ) {}

  async findById(id: string) {
    return this.userRepo.findOne({ where: { id }, relations: ['roles'] });
  }

  async findByEmail(email: string) {
    return this.userRepo.findOne({ where: { email }, relations: ['roles'] });
  }

  async getProfile(id: string) {
    const user = await this.findById(id);
    if (!user) throw new NotFoundException('Usuario no encontrado');
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      roles: user.roles.map((r) => r.role_name),
    };
  }

  async listAll() {
    try {
      const users = await this.userRepo.find({ relations: ['roles'] });
      return users.map((u) => ({
        id: u.id,
        email: u.email,
        name: u.name,
        roles: u.roles.map((r) => r.role_name),
      }));
    } catch {
      throw new InternalServerErrorException('Error al listar usuarios');
    }
  }

  async assignRoles(id: string, roleNames: string[]) {
    const user = await this.findById(id);
    if (!user) throw new NotFoundException('Usuario no encontrado');

    const roles = await this.rolesService.findByNames(roleNames);
    if (roles.length !== roleNames.length) {
      throw new BadRequestException('roles inválidos');
    }

    user.roles = roles;
    await this.userRepo.save(user);
    return { message: 'Roles asignados' };
  }
}
