export default defineEventHandler( async event => {
  const headers = event.headers
  const { user } = await getExistingSession( headers )

  if ( ! user ) {
    throw createError( {
      statusCode: 401,
      statusMessage: 'Unauthorized',
    } )
  }

  const facilities = await prisma.facility.findMany( {
    select: {
      id: true,
      name: true,
    },
    orderBy: {
      name: 'asc',
    },
  } )

  return facilities
} )
