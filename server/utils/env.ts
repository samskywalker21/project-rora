import 'dotenv/config'
import { cleanEnv, str, url } from 'envalid'

export const env = cleanEnv( process.env, {
  DATABASE_URL: str(),
  BETTER_AUTH_SECRET: str(),
  BETTER_AUTH_URL: url(),
} )
