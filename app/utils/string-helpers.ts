export function parseHistory( history: string ) {
  switch ( history ) {
    case 'N':
      return 'New'
    case 'R':
      return 'Re-Treatment'
    default:
      return 'Unknown'
  }
}

export function parseReason( reason: string ) {
  switch ( reason ) {
    case 'B':
      return 'Baseline'
    case 'M':
      return 'Follow-up'
    case 'PT1':
      return 'Post-Treatment 1'
    case 'PT2':
      return 'Post-Treatment 2'
    case 'D':
      return 'Diagnostic'
    default:
      return 'Unknown'
  }
}
