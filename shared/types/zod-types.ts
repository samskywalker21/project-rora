import * as z from 'zod'

export const specimenInputSchema = z.object( {
  facilityId: z.coerce.number( 'Required' ).int(),
  dateCollected: z.string().optional(),
  dateReceived: z.string().optional(),
  lastName: z.string( 'Required' ).trim().toUpperCase(),
  firstName: z.string( 'Required' ).trim(),
  middleName: z.string().trim().optional(),
  serial: z.string().trim().optional(),
  volume: z.string().trim().optional(),
  consistency: z.string().trim().optional(),
  history: z.string().trim().optional(),
  status: z.string( 'Required' ).trim(),
  reason: z.string().trim().optional(),
  followUp: z.coerce.number().int().optional(),
  specimenTests: z
    .array( z.coerce.number().int(), { error: 'Required' } )
    .optional(),
  remarks: z.string().trim().optional(),
} )

export type SpecimenInput = z.infer< typeof specimenInputSchema >
