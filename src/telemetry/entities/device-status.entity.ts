import { Entity, Column, PrimaryColumn, UpdateDateColumn } from 'typeorm';

@Entity('device_status')
export class DeviceStatus {
  @PrimaryColumn()
  deviceId: string;

  @Column({ type: 'float', nullable: true })
  lastSoc: number;

  @Column({ type: 'float', nullable: true })
  lastKwh: number;

  @UpdateDateColumn()
  lastUpdated: Date;
}