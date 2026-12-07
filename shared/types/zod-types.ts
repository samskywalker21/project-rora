import * as z from 'zod'

export const specimenInputSchema = z.object( {
  facilityId: z.coerce.number( 'Required' ).int(),
  dateCollected: z.string( 'Required' ),
  dateReceived: z.string( 'Required' ),
  lastName: z.string( 'Required' ).trim().toUpperCase(),
  firstName: z.string( 'Required' ).trim(),
  middleName: z.string().trim().optional(),
  serial: z.string( 'Required' ).trim(),
  volume: z.string( 'Required' ).trim(),
  consistency: z.string( 'Required' ).trim(),
  history: z.string( 'Required' ).trim(),
  status: z.string( 'Required' ).trim(),
  reason: z.string( 'Required' ).trim(),
  followUp: z.coerce.number().int().optional(),
  specimenTests: z.array( z.coerce.number().int(), { error: 'Required' } ),
  remarks: z.string().trim().optional(),
} )

export type SpecimenInput = z.infer< typeof specimenInputSchema >
