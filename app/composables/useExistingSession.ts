export default async function () {
  const { data: session } = await authClient.useSession( useFetch )

  if ( ! session ) {
    await navigateTo( '/' )
  }

  return {
    session: session.value?.session,
    user: session.value?.user,
  }
}
