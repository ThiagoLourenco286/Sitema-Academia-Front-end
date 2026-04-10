"use server"

import { deleteAluno } from "@/src/http/delete-aluno"
import { redirect } from "next/navigation"

export async function deleteAlunoAction(alunoId: string) {
    await deleteAluno({
        alunoId
    })
    redirect('/alunos')
}
