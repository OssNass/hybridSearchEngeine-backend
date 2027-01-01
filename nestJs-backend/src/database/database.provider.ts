
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';

import * as schema from './schema/index.js';

import { DATABASE, PG_POOL } from './database.constants.js';

export const databaseProviders = [
  {
    provide: PG_POOL,
    inject: [ConfigService],
    useFactory: (config: ConfigService) => {
      const pool = new Pool({
        connectionString: config.getOrThrow<string>('DATABASE_URL'),
        max: config.getOrThrow<number>('DB_POOL_MAX_CONNECTIONS'),
        idleTimeoutMillis: config.getOrThrow<number>('DB_POOL_IDLE_TIMEOUT_MS'),
        connectionTimeoutMillis:config.getOrThrow<number>('DB_POOL_CONNECTION_TIMEOUT_MS'),
      });
      return pool;
    },
  },

  {
    provide: DATABASE,
    inject: [PG_POOL],
    useFactory: (pool: Pool) => {
      return drizzle(pool, { schema });
    },
  },
];


