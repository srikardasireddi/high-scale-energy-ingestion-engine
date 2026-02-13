import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TelemetryModule } from './telemetry/telemetry.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'user',
      password: 'password',
      database: 'fleet_db',
      autoLoadEntities: true, // Automatically finds your entities
      synchronize: true,      // Keeps DB schema in sync with your code
    }),
    TelemetryModule,
  ],
})
export class AppModule {}