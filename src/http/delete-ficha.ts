import { api } from "./api-client";

interface deleteFichaRequest{
    matriculaId: string,
    fichaId: string,
}

export async function deleteFicha({matriculaId, fichaId}: deleteFichaRequest) {
    await api.delete(`fichas/details/${matriculaId}/${fichaId}`)
}