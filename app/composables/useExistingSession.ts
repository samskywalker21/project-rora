export default async function () {
  const { data: session } = await authClient.useSession( useFetch )

  return {
    session: session.value?.session,
    user: session.value?.user,
  }
}
