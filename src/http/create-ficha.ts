import { cookies } from "next/headers";
import { api } from "./api-client";

interface CreateFichaRequest {
  titulo: string | null;
  fichaTreino: string;
  matriculaId: string
}

type CreateFichaResponse = void;

export async function createFicha({
  titulo,
  fichaTreino,
  matriculaId
}: CreateFichaRequest): Promise<CreateFichaResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  await api.post(`fichas/fichas-create/${matriculaId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    json: {
      titulo,
      fichaTreino,
    },
  });
}
