import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { UserEntity } from '../../user/user.entity/user.entity';

@Entity('roles')
export class Role {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'role_name', unique: true })
  role_name: string;

  @Column({ nullable: true })
  description?: string;

  @ManyToMany(() => UserEntity, (userEntity: UserEntity) => userEntity.roles)
  users: UserEntity[];
}