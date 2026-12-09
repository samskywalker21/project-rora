import { FetchError } from 'ofetch'

export default function ( error: unknown ) {
  const toast = useToast()

  if ( error instanceof FetchError ) {
    toast.add( {
      title: 'Error',
      description: error.statusMessage,
      color: 'error',
    } )

    return
  }

  if ( error instanceof Error ) {
    toast.add( {
      title: 'Error',
      description: error.message,
      color: 'error',
    } )

    return
  }
}
