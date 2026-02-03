import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { drizzleProvider } from './drizzle.provider';
import { DatabaseService } from './database.service';

@Module({
  imports: [
    // el consumidor decide si es global o no
    ConfigModule,
  ],
  providers: [
    drizzleProvider,
    DatabaseService,
  ],
  exports: [
    drizzleProvider,
    DatabaseService,
  ],
})
export class DatabaseModule {}
