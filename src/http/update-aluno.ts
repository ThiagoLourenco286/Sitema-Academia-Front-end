import { api } from "./api-client";

interface UpdateAlunoRequest {
  alunoId: string;
  name: string;
  cadastroDePessoasFisicas: string;
  dataDeNascimento: string; // yyyy-mm-dd
  plano: "MENSAL"| "TRIMESTRAL"| "ANUAL"| "PERSONALIZADO";
  status: "ATIVO" | "VENCIDO" | "CANCELADO";
}

export async function updateAluno({ alunoId, ...data }: UpdateAlunoRequest) {
  await api.put(`alunos/${alunoId}`, {
    json: data,
  });
}
