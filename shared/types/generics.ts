export type MasterlistRow = {
  id: string
  serial: string | null
  lastName: string
  firstName: string
  middleName: string
  facilityId: number
  reason: string | null
  followUp: number | null
  history: string | null
  volume: number | null
  consistency: string | null
  dateCollected: string | null
  dateReceived: string | null
  status: string | null
  remarks: string | null
  createdById: string
  createdAt: string
  updatedById: string
  updatedAt: string
  createdBy: {
    firstName: string
    lastName: string
  }
  facility: {
    name: string
  }
  specimenTests: {
    labTest: {
      code: string
    }
  }[]
  updatedBy: {
    firstName: string
    lastName: string
  }
}
