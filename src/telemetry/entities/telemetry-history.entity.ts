import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Index } from 'typeorm';

@Entity('telemetry_history')
@Index(['deviceId', 'timestamp']) // Crucial for performance!
export class TelemetryHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  deviceId: string;

  @Column({ type: 'bigint' })
  timestamp: number;

  @Column({ type: 'float', nullable: true })
  kwhConsumedAc: number;

  @Column({ type: 'float', nullable: true })
  kwhDeliveredDc: number;

  @Column({ type: 'float', nullable: true })
  soc: number;

  @Column({ type: 'float', nullable: true })
  batteryTemp: number;

  @CreateDateColumn()
  createdAt: Date;
}