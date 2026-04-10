"use client"

import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Label } from "@/src/components/ui/label"
import { Separator } from "@/src/components/ui/separator"
import { Textarea } from "@/src/components/ui/textarea"
import { useFormState } from "@/src/hooks/use-form-state"
import { createFichaAction } from "./action"
import { AlertTriangle, ArrowLeftCircle, BadgeCheck, Loader2 } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/src/components/ui/alert"
import { useParams } from "next/navigation"
import Link from "next/link"

export function CreateFichaForm() {

    const { matriculaId } = useParams<{ matriculaId: string }>()

    const [{ errors, message, success }, handleSubmit, isPending] = useFormState(
        createFichaAction
    )


    return (
        <form onSubmit={handleSubmit} className="space-y-5">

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

            {
                success === true && message && (
                    <Alert variant="success">
                        <BadgeCheck className="size-4" />
                        <AlertTitle className="text-green-500" >
                            Usuario criado com sucesso!
                        </AlertTitle>
                        <AlertDescription className="text-green-500">
                            {message}
                        </AlertDescription>
                    </Alert>
                )
            }

            <Button asChild variant='link'>
                <Link href={'/fichas'}>
                    <ArrowLeftCircle className="size-5 text-lime-400" />
                </Link>
            </Button>

            <Input type="hidden" name="matriculaId" value={matriculaId} />

            <div className="space-y-2">
                <Label htmlFor="titulo">Titulo</Label>
                <Input id="titulo" name="titulo" />
                {errors?.titulo && (
                    <p className="text-red-400">{errors.titulo[0]}</p>
                )}
            </div>
            <div className="space-y-2">
                <Label htmlFor="fichaTreino">Ficha de Treino</Label>
                <Textarea id="fichaTreino" name="fichaTreino" className="h-72 resize-y" />
                {errors?.fichaTreino && (
                    <p className="text-red-400">{errors.fichaTreino[0]}</p>
                )}
            </div>

            <Separator />

            <Button type="submit" disabled={isPending} className="bg-lime-400 hover:bg-lime-500">
                {isPending ? (
                    <Loader2 className="animate-spin" />
                ) : ('Crie a ficha')}
            </Button>
        </form>
    )
}