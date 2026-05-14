import { Module } from '@nestjs/common';
import { AppointmentsController } from './appointments.controller';
import { AppointmentsService } from './appointments.service';
import { UserModule } from 'src/user/user.module';
import { AppointmentsEntity } from './appointments.entity/appointments.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    imports: [TypeOrmModule.forFeature([AppointmentsEntity]), UserModule],
    providers: [AppointmentsService],
    controllers: [AppointmentsController],
    exports: [AppointmentsService, TypeOrmModule],
})
export class AppointmentsModule {}
