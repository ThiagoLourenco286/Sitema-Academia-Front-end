import { redirect } from 'next/navigation'
import {cookies} from 'next/headers'
import { getProfile } from '../http/get-profile'

export async function isAuthenticated(){
    const token = (await cookies()).get('token')?.value

    return token
}

export async function auth() {
  const cookiesStore = await cookies()
  const token = cookiesStore.get('token')?.value

  if (!token) {
    redirect('/auth/sign-in')
  }

  try {
    const { user } = await getProfile()

    return { user }
  } catch {
    redirect('/auth/sign-out')
  }
}

export async function getCurrentMatriculaId() {
  return (await cookies()).get('matricula')?.value ?? null
}
