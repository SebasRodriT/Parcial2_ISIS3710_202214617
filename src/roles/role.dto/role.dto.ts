import { IsDefined, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateRoleDto {
  @IsDefined({ message: 'role_name es requerido' })
  @IsString({ message: 'role_name es requerido' })
  @IsNotEmpty({ message: 'role_name es requerido' })
  role_name: string;

  @IsOptional()
  @IsString()
  description?: string;
}
