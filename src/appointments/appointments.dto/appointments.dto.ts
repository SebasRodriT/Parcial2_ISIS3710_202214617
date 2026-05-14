import { IsDate, IsEnum, IsString } from "class-validator";
import type { StatusType } from "../appointments.entity/appointments.entity";

export class AppointmentsDto {
    @IsDate()
    datetime: Date;

    @IsEnum({ message: "status must be a valid StatusType" })
    status: StatusType;

    @IsDate()
    created_at: Date;

    @IsString()
    motivo: string;
}
