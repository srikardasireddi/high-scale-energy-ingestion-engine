import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TelemetryController } from './telemetry.controller';
import { TelemetryService } from './telemetry.service';
import { DeviceStatus } from './entities/device-status.entity';
import { TelemetryHistory } from './entities/telemetry-history.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DeviceStatus, TelemetryHistory])],
  controllers: [TelemetryController],
  providers: [TelemetryService],
})
export class TelemetryModule {}