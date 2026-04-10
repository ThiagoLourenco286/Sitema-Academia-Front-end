'use server'

import { createFicha } from "@/src/http/create-ficha";
import { HTTPError } from "ky";
import z from "zod";

const createAlunoSchema = z
    .object({
        titulo: z.string().nullable(),
        fichaTreino: z.string().refine((value) => value.trim().split("").length > 1, { message: "Adicione a ficha de treino do aluno" }),
        matriculaId: z.string()
    })


export async function createFichaAction(data: FormData) {
    const result = createAlunoSchema.safeParse(Object.fromEntries(data));

    if (!result.success) {
        const errors = result.error.flatten().fieldErrors;

        return {
            success: false,
            message: null,
            errors,
        };
    }

    const { titulo, fichaTreino, matriculaId } = result.data;

    try {
        await createFicha({
            titulo,
            fichaTreino,
            matriculaId
        })
    } catch (err) {
        if (err instanceof HTTPError) {
            const { message } = await err.response.json();

            return {
                success: false,
                message,
                errors: null,
            };
        }

        return {
            success: false,
            message: 'Ocorreu algo inesperado, tente novamente mais tarde.',
            errors: null
        }
    }

    return {
        success: true,
        message: "Ficha criada com sucesso!",
        errors: null
    }
}
