import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import { ConfigService } from '@nestjs/config';

export const DRIZZLE_DB = 'DRIZZLE_DB';

export const drizzleProvider = {
  provide: DRIZZLE_DB,
  inject: [ConfigService],
  useFactory: (config: ConfigService) => {
    const pool = new Pool({
      host: config.get('DB_HOST'),
      port: Number(config.get('DB_PORT')),
      user: config.get('DB_USER'),
      password: config.get('DB_PASSWORD'),
      database: config.get('DB_NAME'),
      ssl: config.get('DB_SSL') === 'true',
    });

    return drizzle(pool);
  },
};
