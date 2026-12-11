export default defineEventHandler( async event => {
  const { session, user } = await getExistingSession( event.headers )

  if ( ! session || ! user ) {
    throw createError( {
      statusCode: 401,
      statusMessage: 'Unauthorized',
    } )
  }

  const masterlist = await prisma.specimen.findMany( {
    include: {
      createdBy: {
        select: {
          firstName: true,
          lastName: true,
        },
      },
      facility: {
        select: {
          name: true,
        },
      },
      specimenTests: {
        include: {
          labTest: {
            select: {
              code: true,
            },
          },
        },
      },
      updatedBy: {
        select: {
          firstName: true,
          lastName: true,
        },
      },
    },
  } )

  return {
    data: masterlist,
  }
} )
