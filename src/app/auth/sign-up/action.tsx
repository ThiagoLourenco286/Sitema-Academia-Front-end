'use server'

import { signUp } from "@/src/http/sign-up";
import { HTTPError } from "ky";
import z from "zod";

const signUpSchema = z
    .object({
        name: z.string().refine((value) => value.split(' ').length > 1, {
            message: 'Por favor, coloque o nome completo.',
        }),
        email: z
            .string()
            .email({ message: "Por favor, providencie um email valido" }),
        password: z.string().min(6, {
            message: "Senha possui menos de 6 caracteres.",
        }),
        password_confirmation: z.string(),
    })
    .refine((data) => data.password === data.password_confirmation, {
        message: "A senhas não são iguais",
        path: ["password_confirmation"],
    });

export async function signUpAction(data: FormData) {
    const result = signUpSchema.safeParse(Object.fromEntries(data));

    if (!result.success) {
        const errors = result.error.flatten().fieldErrors;

        return {
            success: false,
            message: null,
            errors,
        };
    }

    const { name, email, password } = result.data;

    try {
        await signUp({
            name,
            email,
            password,
        });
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
        message: null,
        errors: null
    }
}
