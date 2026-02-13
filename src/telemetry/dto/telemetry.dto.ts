import { IsString, IsNumber, IsOptional, IsEnum } from 'class-validator';

export enum DeviceType {
  METER = 'METER',
  VEHICLE = 'VEHICLE',
}

export class TelemetryDto {
  @IsString()
  deviceId: string;

  @IsEnum(DeviceType)
  type: DeviceType;

  @IsNumber()
  timestamp: number;

  // Smart Meter Fields
  @IsOptional() @IsNumber() kwhConsumedAc?: number;
  @IsOptional() @IsNumber() voltage?: number;

  // Vehicle/Charger Fields
  @IsOptional() @IsNumber() soc?: number;
  @IsOptional() @IsNumber() kwhDeliveredDc?: number;
  @IsOptional() @IsNumber() batteryTemp?: number;
}