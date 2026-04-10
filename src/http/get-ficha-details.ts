import { api } from "./api-client"

interface GetFichaDetailsResponse {
  fichas: {
    id: string
    titulo: string | null
    fichaTreino: string
    professor: {
      name: string
      email: string
    }
    createdAt: string
  }[]
}

export async function getFichaDetails(matriculaId: string) {
  const result = await api
    .get(`fichas/details/${matriculaId}`) // ✅ CORRIGIDO
    .json<GetFichaDetailsResponse>()

  return result
}
