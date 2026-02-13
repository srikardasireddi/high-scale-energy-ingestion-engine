import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { DeviceStatus } from './entities/device-status.entity';
import { TelemetryHistory } from './entities/telemetry-history.entity';
import { TelemetryDto } from './dto/telemetry.dto';

@Injectable()
export class TelemetryService {
  constructor(
    @InjectRepository(DeviceStatus)
    private readonly statusRepo: Repository<DeviceStatus>,
    @InjectRepository(TelemetryHistory)
    private readonly historyRepo: Repository<TelemetryHistory>,
  ) {}

  // A. Polymorphic Ingestion Logic
  async ingest(data: TelemetryDto) {
    // 1. The Live Path: UPSERT (Atomic Update for Dashboard)
    // Ensures O(1) lookup for current device status
    await this.statusRepo.upsert(
      {
        deviceId: data.deviceId,
        lastSoc: data.soc,
        lastKwh: data.kwhConsumedAc ?? data.kwhDeliveredDc,
      },
      ['deviceId'],
    );

    // 2. The History Path: INSERT (Append-only for Audit Trail)
    // Builds the dataset for the 14.4 million daily records
    const history = this.historyRepo.create(data);
    await this.historyRepo.save(history);

    return { status: 'Success', deviceId: data.deviceId, timestamp: data.timestamp };
  }

  // B. Analytical Logic (24-Hour Summary)
  async getPerformance(vehicleId: string) {
    const twentyFourHoursAgo = new Date();
    twentyFourHoursAgo.setHours(twentyFourHoursAgo.getHours() - 24);

    // Optimized Query: Uses Indexes on (deviceId, createdAt) to avoid full table scan
    const stats = await this.historyRepo
      .createQueryBuilder('telemetry')
      .select('AVG(telemetry.batteryTemp)', 'avgTemp')
      .addSelect('SUM(telemetry.kwhConsumedAc)', 'totalAc')
      .addSelect('SUM(telemetry.kwhDeliveredDc)', 'totalDc')
      .where('telemetry.deviceId = :vehicleId', { vehicleId })
      .andWhere('telemetry.createdAt >= :twentyFourHoursAgo', { twentyFourHoursAgo })
      .getRawOne();

    const totalAc = parseFloat(stats.totalAc || 0);
    const totalDc = parseFloat(stats.totalDc || 0);
    
    // Power Loss Thesis: Efficiency = DC Delivered / AC Consumed
    const efficiency = totalAc > 0 ? (totalDc / totalAc) : 0;

    return {
      vehicleId,
      summaryPeriod: '24 Hours',
      averageBatteryTemp: parseFloat(stats.avgTemp || 0).toFixed(2),
      totalEnergyConsumedAc: totalAc,
      totalEnergyStoredDc: totalDc,
      efficiencyRatio: efficiency.toFixed(4),
      status: efficiency < 0.85 ? 'Fault/Leakage Detected' : 'Optimal',
    };
  }
}