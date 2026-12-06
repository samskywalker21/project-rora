import { PrismaPg } from '@prisma/adapter-pg'
import consola from 'consola'
import { Pool } from 'pg'
import { PrismaClient } from '../generated/prisma/client'
import { env } from '../server/utils/env'
import { facilitySeed, labTestSeed } from './data'

const connectionString = env.DATABASE_URL
const pool = new Pool( { connectionString } )
const adapter = new PrismaPg( pool )
const prisma = new PrismaClient( { adapter } )

async function main() {
  await prisma.facility
    .createMany( {
      data: facilitySeed,
      skipDuplicates: true,
    } )
    .then( () => {
      consola.success( 'Facilities seeded successfully' )
    } )
    .catch( error => {
      consola.error( error )
    } )

  await prisma.labTest
    .createMany( {
      data: labTestSeed,
      skipDuplicates: true,
    } )
    .then( () => {
      consola.success( 'Lab tests seeded successfully' )
    } )
    .catch( error => {
      consola.error( error )
    } )
}

main()
  .then( async () => {
    await prisma.$disconnect()
    await pool.end()
  } )
  .catch( async e => {
    console.error( e )
    await prisma.$disconnect()
    await pool.end()
    process.exit( 1 )
  } )
