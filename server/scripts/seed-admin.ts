import { APIError } from 'better-auth'
import { consola } from 'consola'
import { auth } from '../utils/auth'

async function seedAdmin() {
  await auth.api
    .signUpEmail( {
      body: {
        email: 'admin@example.com',
        password: 'password123@',
        firstName: 'Admin',
        lastName: 'Admin',
        username: 'administrator',
        role: 'admin',
        name: 'Admin, Admin',
      },
    } )
    .then( () => {
      consola.success( 'Admin seeded successfully' )
      process.exit()
    } )
    .catch( error => {
      error instanceof APIError
        ? consola.error( error.message )
        : consola.error( error )
      process.exit( 1 )
    } )
}

consola.start( 'Seeding admin' )
seedAdmin()
