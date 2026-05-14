import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToMany, JoinTable, OneToMany, } from 'typeorm';
import { Role } from '../../roles/role.entity/role.entity';
import { AppointmentsEntity } from 'src/appointments/appointments.entity/appointments.entity';

@Entity('users')
export class UserEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column()
    name: string;

    @Column({ nullable: true })
    phone?: string;

    @Column({ name: 'is_active', default: true})
    is_active: boolean;

    @CreateDateColumn({ name: 'created_at'})
    created_at: Date;

    @ManyToMany(() => Role, (role: Role) => role.users, { cascade: true, eager: true })
    @JoinTable({
      name: 'user_roles',
      joinColumn: { name: 'user_id', referencedColumnName: 'id' },
      inverseJoinColumn: { name: 'role_id', referencedColumnName: 'id' },
    })
    roles: Role[];

    @OneToMany(() => AppointmentsEntity, appointment => appointment.users)
    appointments: AppointmentsEntity[];

}

