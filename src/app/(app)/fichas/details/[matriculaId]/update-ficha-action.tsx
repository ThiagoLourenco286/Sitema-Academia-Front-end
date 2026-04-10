"use server"

import { updateFicha } from "@/src/http/update-ficha"
import { revalidatePath } from "next/cache"

export async function updateFichaAction(formData: FormData) {
    const matriculaId = formData.get("matriculaId") as string
    const fichaId = formData.get("fichaId") as string

    if (!matriculaId || !fichaId) {
        throw new Error("matriculaId ou fichaId não informado")
    }

    await updateFicha({
        matriculaId,
        fichaId,
        titulo: formData.get("titulo") as string | null,
        fichaTreino: formData.get("fichaTreino") as string,
    })

    revalidatePath(`/fichas/details/${matriculaId}`)
}
