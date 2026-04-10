'use client'

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Separator } from "@/src/components/ui/separator";
import { useFormState } from "@/src/hooks/use-form-state";
import Link from "next/link";
import { signUpAction } from "./action";
import { useRouter } from "next/navigation";
import { AlertTriangle, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/src/components/ui/alert";

export function SignUpForm() {

    const router = useRouter()

    const [{ errors, message, success }, handleSubmit, isPending] = useFormState(
        signUpAction,
        () => {
            router.push('/auth/sign-in')
        }
    )

    return (
        <div className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">

                {
                    success === false && message && (
                        <Alert variant="destructive">
                            <AlertTriangle className="size-4" />
                            <AlertTitle>
                                Falha na inscrição!
                            </AlertTitle>
                            <AlertDescription>
                                {message}
                            </AlertDescription>
                        </Alert>
                    )
                }
                <div className="space-y-1" >
                    <Label htmlFor="name">Nome</Label>
                    <Input name="name" id="name" />
                    {errors?.name && (
                        <p className="text-xs font-medium text-red-500 dark:text-red-400">
                            {errors.name[0]}
                        </p>
                    )}
                </div>

                <div className="space-y-1" >
                    <Label htmlFor="email">E-mail</Label>
                    <Input type="email" name="email" id="email" />
                    {errors?.email && (
                        <p className="text-xs font-medium text-red-500 dark:text-red-400">
                            {errors.email[0]}
                        </p>
                    )}
                </div>

                <div className="space-y-1 " >
                    <Label htmlFor="password">Senha</Label>
                    <Input type="password" name="password" id="password" />
                    {errors?.password && (
                        <p className="text-xs font-medium text-red-500 dark:text-red-400">
                            {errors.password[0]}
                        </p>
                    )}
                </div>

                <div className="space-y-1 " >
                    <Label htmlFor="password_confirmation">Confirme a senha</Label>
                    <Input type="password" name="password_confirmation" id="password_confirmation" />
                    {errors?.password_confirmation && (
                        <p className="text-xs font-medium text-red-500 dark:text-red-400">
                            {errors.password_confirmation[0]}
                        </p>
                    )}
                </div>

                <Separator />

                <Button className="w-full" variant={"secondary"} type="submit" disabled={isPending}>
                    {isPending ? (
                        <Loader2 className="size-4 animate-spin" />
                    ) : ('Criar conta')}
                </Button>

                <Separator />

                <Button className="w-full" variant={"link"} size={"sm"}>
                    <Link href={"/auth/sign-in"}>Já possui cadastro? Faça seu login</Link>
                </Button>
            </form>
        </div>
    )
}