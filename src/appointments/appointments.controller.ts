import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { AppointmentsEntity } from './appointments.entity/appointments.entity';
import { AppointmentsDto } from './appointments.dto/appointments.dto';
import { plainToInstance } from 'class-transformer';

@Controller('appointments')
export class AppointmentsController {
    constructor(private readonly appointmentsService: AppointmentsService) {}

    @Post()
    async create(@Body() appointmentDto: AppointmentsDto): Promise<AppointmentsEntity> {
        const appointment: AppointmentsEntity = plainToInstance(AppointmentsEntity, appointmentDto);
        return await this.appointmentsService.create(appointment);
    }

    @Get()
    async getAllAdmin() {
        return await this.appointmentsService.getAllAdmin();
    }

    @Get('pacientes/:userId')
    async getAllPacientes(@Param('userId') userId: string) {
        return await this.appointmentsService.getAllPacientes(userId);
    }

    @Get('medicos/:doctorId')
    async getAllMedicos(@Param('doctorId') doctorId: string) {
        return await this.appointmentsService.getAllMedicos(doctorId);
    }

    @Patch(':appointmentId')
    async patchState(@Param('appointmentId') appointmentId: string, @Body('state') state: string) {
        return await this.appointmentsService.patchState(appointmentId, state as any);
    }

    @Delete(':appointmentId')
    async delete(@Param('appointmentId') appointmentId: string) {
        await this.appointmentsService.delete(appointmentId);
    }

}
