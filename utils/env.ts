import 'dotenv/config'
import { cleanEnv, str, url } from 'envalid'

export const env = cleanEnv( process.env, {
  DATABASE_URL: str( {
    desc: 'Database connection URL',
    docs: 'https://www.prisma.io/docs/v7/prisma-orm/quickstart/postgresql',
    example:
      'DATABASE_URL="postgresql://username:password@localhost:5432/mydb?schema=public"',
  } ),
  BETTER_AUTH_SECRET: str( {
    desc: 'A secret value used for encryption and hashing.',
    docs: 'https://better-auth.com/docs/installation',
  } ),
  BETTER_AUTH_URL: url( {
    desc: 'Base URL of your app',
    docs: 'https://better-auth.com/docs/installation',
    example: 'http://localhost:3000',
  } ),
} )
