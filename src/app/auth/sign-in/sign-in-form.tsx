'use client'

import { AlertTriangle, Loader2 } from 'lucide-react'
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Separator } from "@/src/components/ui/separator";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from '@/src/components/ui/alert';
import { useFormState } from '@/src/hooks/use-form-state';
import { signInWithEmailAndPassword } from './actions';
import { useRouter } from 'next/navigation';

export function SignInForm() {

    const router = useRouter()

    const [{ errors, message, success }, handleSubmit, isPending] = useFormState(
        signInWithEmailAndPassword,
        () => {
            router.push('/')
        },
    )

    return (
        <div className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
                {
                    success === false && message && (
                        <Alert variant="destructive">
                            <AlertTriangle className='size-4' />
                            <AlertTitle>Sign in failed!</AlertTitle>
                            <AlertDescription>
                                <p>{message}</p>
                            </AlertDescription>
                        </Alert>
                    )
                }
                <div className="space-y-1" >
                    <Label htmlFor="email">E-mail</Label>
                    <Input type="email" name="email" id="email" />
                    {errors?.email && (
                        <p className='text-xs font-medium text-red-500 dark:text-red-400'>
                            {errors.email[0]}</p>   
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

                    <Link href={'/auth/forgot-password'} className="text-xs font-medium text-foreground hover:underline">
                        Esqueceu a senha?</Link>
                </div>

                <Separator />

                <Button className="w-full" type="submit" disabled={isPending}>
                    {isPending ? (
                        <Loader2 className='size-4 animate-spin' />
                    ) : (
                        'Sign in with e-mail'
                    )}
                </Button>

                <Separator />

                <Button className="w-full" variant={"link"} size={"sm"} asChild>
                    <Link href={"/auth/sign-up"}>Crie uma conta</Link>
                </Button>
            </form>
        </div>
    )
}