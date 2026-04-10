"use client"

import { useState } from "react"
import { Input } from "@/src/components/ui/input"
import { Label } from "@/src/components/ui/label"
import { useFormState } from "@/src/hooks/use-form-state"
import { createAlunoAction } from "./action"
import { Button } from "@/src/components/ui/button"
import { AlertTriangle, BadgeCheck, Loader2 } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/src/components/ui/alert"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/src/components/ui/select"

export function CreateAlunoForm() {
    const [{ errors, message, success }, handleSubmit, isPending] =
        useFormState(createAlunoAction)

    const [plano, setPlano] = useState("")
    const [status, setStatus] = useState("")

    return (
        <form onSubmit={handleSubmit} className="space-y-4">

            {success === false && message && (
                <Alert variant="destructive">
                    <AlertTriangle className="size-4" />
                    <AlertTitle>Falha na inscrição!</AlertTitle>
                    <AlertDescription>{message}</AlertDescription>
                </Alert>
            )}

            {success === true && message && (
                <Alert variant="success">
                    <BadgeCheck className="size-4" />
                    <AlertTitle className="text-green-500">
                        Usuário criado com sucesso!
                    </AlertTitle>
                    <AlertDescription className="text-green-500">
                        {message}
                    </AlertDescription>
                </Alert>
            )}

            <div className="space-y-2">
                <Label htmlFor="name">Nome</Label>
                <Input id="name" name="name" />
                {errors?.name && (
                    <p className="text-xs text-red-500">{errors.name[0]}</p>
                )}
            </div>

            <div className="space-y-2">
                <Label htmlFor="cadastroDePessoasFisicas">CPF</Label>
                <Input
                    id="cadastroDePessoasFisicas"
                    name="cadastroDePessoasFisicas"
                />
                {errors?.cadastroDePessoasFisicas && (
                    <p className="text-xs text-red-500">
                        {errors.cadastroDePessoasFisicas[0]}
                    </p>
                )}
            </div>

            <div className="space-y-2">
                <Label>Data de nascimento</Label>
                <Input name="dataDeNascimento" type="date" />
                {errors?.dataDeNascimento && (
                    <p className="text-xs text-red-500">
                        {errors.dataDeNascimento[0]}
                    </p>
                )}
            </div>

            <div className="space-y-2">
                <input type="hidden" name="plano" value={plano} />
                <Label>Plano</Label>
                <Select onValueChange={setPlano}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Plano" />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="MENSAL">MENSAL</SelectItem>
                            <SelectItem value="TRIMESTRAL">TRIMESTRAL</SelectItem>
                            <SelectItem value="ANUAL">ANUAL</SelectItem>
                            <SelectItem value="PERSONALIZADO">PERSONALIZADO</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>

                {errors?.plano && (
                    <p className="text-xs text-red-500">{errors.plano[0]}</p>
                )}
            </div>

            <div className="space-y-2">
                <input type="hidden" name="status" value={status} />
                <Label>Status</Label>
                <Select onValueChange={setStatus}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="ATIVO">ATIVO</SelectItem>
                            <SelectItem value="VENCIDO">VENCIDO</SelectItem>
                            <SelectItem value="CANCELADO">CANCELADO</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>

                {errors?.status && (
                    <p className="text-xs text-red-500">{errors.status[0]}</p>
                )}
            </div>

            <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? <Loader2 className="animate-spin" /> : "Criar Aluno"}
            </Button>
        </form>
    )
}
