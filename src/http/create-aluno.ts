import { api } from "./api-client"

interface CreateAlunoResquest{
    name: string,
    cadastroDePessoasFisicas: string,
    dataDeNascimento: Date,
    plano: "MENSAL"| "TRIMESTRAL"| "ANUAL"| "PERSONALIZADO",
    status: "ATIVO" | "VENCIDO" | "CANCELADO"
}

type CreateAlunoResponse = void

export async function createAluno({
    name, 
    cadastroDePessoasFisicas, 
    dataDeNascimento,
    plano, 
    status

}: CreateAlunoResquest): Promise<CreateAlunoResponse> {
    await api.post('alunos/create-aluno', {
        json: {
            name, 
            cadastroDePessoasFisicas,
            dataDeNascimento,
            plano,
            status
        }
    } )
}