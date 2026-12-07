export async function getExistingSession( header: Headers ) {
  const session = await auth.api.getSession( { headers: header } )

  return {
    session: session?.session,
    user: session?.user,
  }
}
