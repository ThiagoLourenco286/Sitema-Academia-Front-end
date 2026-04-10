"use client"
import { useFormStatus } from "react-dom"
import { Loader2, Trash2 } from "lucide-react"
import { Button } from "@/src/components/ui/button"
import { deleteAlunoAction } from "./delete-aluno-action"

interface DeleteAlunoButtonProps {
    alunoId: string
}

export function DeleteButton({ alunoId }: DeleteAlunoButtonProps) {
    const { pending } = useFormStatus()

    return (
        <form action={deleteAlunoAction.bind(null, alunoId)}>
            <Button variant="destructive" type="submit" disabled={pending}>
                {pending && <Loader2 className="animate-spin size-4 mr-2" />}
                <Trash2 />
            </Button>
        </form>
    )
}
