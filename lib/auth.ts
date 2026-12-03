import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { prisma } from '@/lib/prisma' // your prisma client instance

export const auth = betterAuth( {
  emailAndPassword: {
    enabled: true,
  },
  database: prismaAdapter( prisma, {
    provider: 'postgresql',
  } ),
  advanced: {
    database: {
      joins: true,
    },
  },
} )
