import { cookies } from "next/headers"
import { api } from "./api-client"

export interface AdminDashboardResponse {
  alunos: {
    total: number
    ativos: number
    vencidos: number
    cancelados: number
    percentualAtivos: number
  }
  faturamentoTotal: number
  planos: {
    id: string
    nome: string | null
    tipo: string
    valor: number
    totalAlunos: number
    ativos: number
    faturamento: number
    percentualAtivos: number
  }[]
}



export async function getAdminDashboardAction() {
    const cookieStore = await cookies();
      const token = cookieStore.get("token")?.value;

  const result = await api.get('', {
     headers: {
        Authorization: `Bearer ${token}`,
      },
  }).json<AdminDashboardResponse>() 

  return result
}
