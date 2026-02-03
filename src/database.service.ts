import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DRIZZLE_DB } from './drizzle.provider';

@Injectable()
export class DatabaseService implements OnModuleInit {
  private readonly logger = new Logger(DatabaseService.name);

  constructor(
    private readonly config: ConfigService,
    @Inject(DRIZZLE_DB) private readonly db: any,
  ) {}

  onModuleInit() {
    const required = [
      'DB_HOST',
      'DB_PORT',
      'DB_USER',
      'DB_PASSWORD',
      'DB_NAME',
    ];

    const missing = required.filter((k) => !this.config.get(k));
    if (missing.length) {
      throw new Error(`Faltan variables: ${missing.join(', ')}`);
    }

    this.logger.log('Drizzle DB inicializada correctamente');
  }

  getDb() {
    return this.db;
  }
}
