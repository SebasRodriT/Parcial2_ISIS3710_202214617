import { UserEntity } from "src/user/user.entity/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

export type StatusType =  "pending" | "cancelled" | "done";

@Entity()
export class AppointmentsEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({type: 'uuid', nullable: false})
    userId: string;

    @Column({type: 'uuid', nullable: false})
    doctorId: string;

    @Column({type: 'timestamp', nullable: false})
    datetime: Date;

    @Column({ type: 'enum', enum: ['pending', 'cancelled', 'done']})
    status: StatusType;

    @CreateDateColumn({type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
    created_at: Date;

    @Column({type: 'text'})
    motivo: string;

    @ManyToOne(() => UserEntity, user => user.appointments)
    users: UserEntity[];




}
