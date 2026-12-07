export default defineNuxtRouteMiddleware( async () => {
  const { session } = await useExistingSession()

  if ( session ) {
    return navigateTo( '/dashboard', { replace: true } )
  }
} )
