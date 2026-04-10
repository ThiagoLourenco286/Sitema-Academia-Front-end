import { api } from "./api-client"

interface DeleteAlunoRequest{
    alunoId: string
}

export async function deleteAluno({alunoId}: DeleteAlunoRequest) {
    await api.delete(`alunos/${alunoId}`)
}