import dotenv from 'dotenv';
import { Knex } from 'knex';
dotenv.config();

const config: { [key: string]: Knex.Config } = {
  development: {
    client: 'mysql2',
    connection: {
      host: process.env.DB_HOST || '127.0.0.1',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'weather_db',
      port: parseInt(process.env.DB_PORT || '3306', 10),
    },
    migrations: { directory: './migrations' },
  },
};

export default config;
