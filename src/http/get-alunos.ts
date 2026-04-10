import { cookies } from "next/headers";
import { api } from "./api-client";

interface GetAlunosResponse {
  alunos: {
    id: string;
    name: string;
    status: string;
    matricula: string
  }[];
}

export async function getAlunos() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const result = await api.get("alunos", {
    headers: {
        Authorization: `Bearer ${token}`,
      },
  }).json<GetAlunosResponse>();

  return result;
}
