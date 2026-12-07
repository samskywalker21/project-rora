export default defineEventHandler( async event => {
  const headers = event.headers
  const { user } = await getExistingSession( headers )

  if ( ! user ) {
    throw createError( {
      statusCode: 401,
      statusMessage: 'Unauthorized',
    } )
  }

  const labs = await prisma.labTest.findMany( {
    select: {
      id: true,
      name: true,
      code: true,
    },
    orderBy: {
      code: 'asc',
    },
  } )

  return labs
} )
