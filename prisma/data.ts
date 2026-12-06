import type {
  FacilityCreateInput,
  LabTestCreateInput,
} from '../generated/prisma/models'

export const facilitySeed: FacilityCreateInput[] = [
  {
    name: 'Gusa HC',
  },
  {
    name: 'RHU Kapatagan',
  },
  {
    name: 'NMMC',
  },
  {
    name: 'CHO Malaybalay',
  },
  {
    name: 'Pagatpat HC',
  },
]

export const labTestSeed: LabTestCreateInput[] = [
  {
    name: 'Sputum Smear Microscopy',
    code: 'SSM',
  },
  {
    name: 'TB Culture',
    code: 'TBC',
  },
  {
    name: 'Drug Susceptibility Testing',
    code: 'DST',
  },
  {
    name: 'Xpert XDR',
    code: 'XDR',
  },
  {
    name: 'Bedaquiline, Pretomanid, and Linezolid',
    code: 'BPaL',
  },
  {
    name: 'Xpert MTB/RIF Ultra',
    code: 'ULTRA',
  },
]
