import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Role } from './role.entity/role.entity';
import { CreateRoleDto } from './role.dto/role.dto';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role) private readonly roleRepo: Repository<Role>,
  ) {}

  async create(dto: CreateRoleDto) {
    const exists = await this.roleRepo.findOne({
      where: { role_name: dto.role_name },
    });
    if (exists) throw new ConflictException('role_name ya existe');

    const role = this.roleRepo.create(dto);
    const saved = await this.roleRepo.save(role);
    return { message: 'Rol creado con éxito', roleId: saved.id };
  }

  async findAll() {
    try {
      const roles = await this.roleRepo.find();
      return roles.map((r) => ({
        id: r.id,
        role_name: r.role_name,
        description: r.description,
      }));
    } catch {
      throw new InternalServerErrorException('Error al obtener roles');
    }
  }

  async findByNames(names: string[]): Promise<Role[]> {
    return this.roleRepo.find({ where: { role_name: In(names) } });
  }
}
