import { Controller, Post, Get, Body, Param, UsePipes, ValidationPipe } from '@nestjs/common';
import { TelemetryService } from './telemetry.service';
import { TelemetryDto } from './dto/telemetry.dto';

@Controller('v1/telemetry')
export class TelemetryController {
  constructor(private readonly telemetryService: TelemetryService) {}

  // Endpoint for Meter and Vehicle Stream Ingestion
  @Post('ingest')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  async ingestTelemetry(@Body() data: TelemetryDto) {
    return this.telemetryService.ingest(data);
  }

  // Requirement D: Analytical Endpoint
  @Get('performance/:vehicleId')
  async getVehiclePerformance(@Param('vehicleId') vehicleId: string) {
    return this.telemetryService.getPerformance(vehicleId);
  }
}