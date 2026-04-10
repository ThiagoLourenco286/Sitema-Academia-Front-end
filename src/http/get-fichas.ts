import { api } from "./api-client";

interface GetFichaResponse{
    fichas: {
        id: string,
        professor: {
            name: string,
            email: string
        },
        aluno: {
            id: string,
            name: string,
            matricula: string
        }
    }[]
}

export async function getFichas() {
    const result = await api.get('fichas' ).json<GetFichaResponse>()

    return result
}