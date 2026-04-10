"use client"
import { useFormStatus } from "react-dom"
import { Loader2, Trash2 } from "lucide-react"
import { Button } from "@/src/components/ui/button"
import { deleteFichaAction } from "./delete-ficha-action"

interface DeleteFichaButtonProps {
    fichaId: string,
    matriculaId: string
}

export function DeleteButton({ fichaId, matriculaId }: DeleteFichaButtonProps) {
    const { pending } = useFormStatus()

    return (
        <form action={deleteFichaAction.bind(null, matriculaId, fichaId)}>
            <Button variant="destructive" type="submit" disabled={pending}>
                {pending && <Loader2 className="animate-spin size-4 mr-2" />}
                <Trash2 />
            </Button>
        </form>
    )
}