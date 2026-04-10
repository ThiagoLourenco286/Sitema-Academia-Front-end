'use server'

import { updateAluno } from "@/src/http/update-aluno"
import { redirect } from "next/navigation"

export async function updateAlunoAction(formData: FormData) {
    const alunoId = formData.get("alunoId") as string

    await updateAluno({
        alunoId,
        name: formData.get("name") as string,
        cadastroDePessoasFisicas: formData.get("cadastroDePessoasFisicas") as string,
        dataDeNascimento: formData.get("dataDeNascimento") as string,
        plano: formData.get("plano") as "MENSAL" | "TRIMESTRAL" | "ANUAL" | "PERSONALIZADO",
        status: formData.get("status") as "ATIVO" | "VENCIDO" | "CANCELADO",
    });

    redirect(`/alunos/${alunoId}`)
}
