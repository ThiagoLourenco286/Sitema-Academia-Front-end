import { api } from "./api-client"

interface UpdateFichaRequest {
  matriculaId: string
  fichaId: string
  titulo: string | null
  fichaTreino: string
}

export async function updateFicha({
  matriculaId,
  fichaId,
  titulo,
  fichaTreino,
}: UpdateFichaRequest) {
  await api.put(`fichas/details/${matriculaId}/${fichaId}`, {
    json: {
      titulo,
      fichaTreino,
    },
  })
}
