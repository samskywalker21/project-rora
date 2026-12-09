export default defineEventHandler( async event => {
  const { session, user } = await getExistingSession( event.headers )

  if ( ! session || ! user ) {
    throw createError( {
      statusCode: 401,
      statusMessage: 'Unauthorized',
    } )
  }

  const { error, data } = await readValidatedBody( event, data =>
    specimenInputSchema.safeParse( data )
  )

  if ( error ) {
    throw createError( {
      statusCode: 400,
      statusMessage: 'Invalid request body',
      data: JSON.parse( error.message ),
    } )
  }

  const { specimenTests, ...specimen } = data

  await prisma.specimen.create( {
    data: {
      ...specimen,
      dateCollected: specimen.dateCollected
        ? new Date( specimen.dateCollected ).toISOString()
        : undefined,
      dateReceived: specimen.dateReceived
        ? new Date( specimen.dateReceived ).toISOString()
        : undefined,
      createdById: user.id,
      updatedById: user.id,
      volume: Number( specimen.volume ) ?? undefined,
      specimenTests: {
        create: specimenTests
          ? specimenTests.map( test => ( { labTestId: test } ) )
          : [],
      },
    },
  } )

  return {
    message: 'Specimen added successfully',
  }
} )
