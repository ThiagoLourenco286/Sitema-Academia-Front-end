"use server"

import { deleteFicha } from "@/src/http/delete-ficha";
import { revalidatePath } from "next/cache";

export async function deleteFichaAction(matriculaId: string, fichaId: string) {
    await deleteFicha({
        matriculaId,
        fichaId
    })

    revalidatePath(`/alunos/${matriculaId}`)
}