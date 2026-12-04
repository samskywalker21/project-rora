export default defineEventHandler( async () => {
  const admin = await prisma.user.findFirst( {
    where: {
      role: 'admin',
    },
    select: {
      id: true,
    },
  } )

  if ( admin ) {
    throw createError( {
      statusCode: 409,
      statusMessage: 'Admin already exists',
    } )
  }

  await auth.api.signUpEmail( {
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

  return {
    message: 'Admin created successfully',
  }
} )
