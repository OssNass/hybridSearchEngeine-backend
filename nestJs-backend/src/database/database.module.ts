import {
  Global,
  Module,
  Inject,
  OnApplicationShutdown,
} from '@nestjs/common';

import { Pool } from 'pg';

import { databaseProviders } from './database.provider.js';
import { PG_POOL, DATABASE } from './database.constants.js';

@Global()
@Module({
  providers: [...databaseProviders],
  exports: [DATABASE],
})
export class DatabaseModule implements OnApplicationShutdown {
  constructor(
    @Inject(PG_POOL)
    private readonly pool: Pool,
  ) {}

  async onApplicationShutdown() {
    await this.pool.end();
  }
}

