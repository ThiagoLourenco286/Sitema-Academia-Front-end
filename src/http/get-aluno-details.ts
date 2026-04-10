import { api } from "./api-client";

interface AlunoDetails {
  aluno: {
    id: string;
    name: string;
    matricula:string,
    cadastroDePessoasFisicas: string;
    dataDeNascimento: Date;
    plano: {
      id: string,
      name: string,
      tipo: string,
      valor: string ,
      ativo: boolean,
      ducaraoDias: Date
    },
    status: string;
    fichas: {
      id: string,
      titulo: string | null;
      fichaTreino?: string;
      professor: {
        name: string;
        email: string;
      };
      createdAt: Date;
    }[];
  };
}

export async function getAlunoDetails(alunoId: string) {
  const result = api.get(`alunos/${alunoId}`).json<AlunoDetails>();

  return result;
}
