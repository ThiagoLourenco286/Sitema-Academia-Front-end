'use server'

import { createAluno } from "@/src/http/create-aluno"
import { HTTPError } from "ky"
import z from "zod"

const createAlunoSchema = z.object({
    name: z.string().refine(
        (value) => value.trim().split(" ").length > 1,
        { message: "Por favor, coloque o nome completo." }
    ),
    cadastroDePessoasFisicas: z
        .string()
        .min(11, { message: "CPF inválido!" }),
    dataDeNascimento: z.coerce.date({
        message: "Data de nascimento obrigatória!",
    }),
    plano: z.enum(["MENSAL", "TRIMESTRAL", "ANUAL", "PERSONALIZADO"]),
    status: z.enum(["ATIVO", "VENCIDO", "CANCELADO"]),
})

export async function createAlunoAction(data: FormData) {
    const result = createAlunoSchema.safeParse(
        Object.fromEntries(data)
    )

    if (!result.success) {
        return {
            success: false,
            message: null,
            errors: result.error.flatten().fieldErrors,
        }
    }

    const {
        name,
        cadastroDePessoasFisicas,
        dataDeNascimento,
        plano,
        status,
    } = result.data

    try {
        await createAluno({
            name,
            cadastroDePessoasFisicas,
            dataDeNascimento,
            plano,
            status,
        })
    } catch (err) {
        if (err instanceof HTTPError) {
            const { message } = await err.response.json()
            return {
                success: false,
                message,
                errors: null,
            }
        }

        return {
            success: false,
            message:
                "Ocorreu algo inesperado, tente novamente mais tarde.",
            errors: null,
        }
    }

    return {
        success: true,
        message: "Usuário criado com sucesso!",
        errors: null,
    }
}
