import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AppointmentsEntity, StatusType } from './appointments.entity/appointments.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AppointmentsService {
    constructor(
        @InjectRepository(AppointmentsEntity) private readonly appointmentsRepository: Repository<AppointmentsEntity>,
    ) {}

    async create(appointment: AppointmentsEntity): Promise<AppointmentsEntity> {
        return await this.appointmentsRepository.save(appointment);
    }

    async getAllAdmin(): Promise<AppointmentsEntity[]> {
        return await this.appointmentsRepository.find({ relations: ['user'] });
    }

    async getAllPacientes(userId: string): Promise<AppointmentsEntity[]> {
        return await this.appointmentsRepository.find({
            where: { userId },
            relations: ['user'],
        });
    }

    async getAllMedicos(doctorId: string): Promise<AppointmentsEntity[]> {
        return await this.appointmentsRepository.find({
            where: { doctorId: doctorId },
            relations: ['user'],
        });
    }

    async patchState(appointmentId: string, state: StatusType): Promise<AppointmentsEntity> {
        const appointment = await this.appointmentsRepository.findOne({
            where: { id: appointmentId },
        });
        if (appointment) {
            appointment.status = state;
            return await this.appointmentsRepository.save(appointment);
        }
        throw new Error('No fue encontrada la cita con el id dado');
    }

    async delete(appointmentId: string): Promise<void> {
        await this.appointmentsRepository.delete(appointmentId);
    }
}
