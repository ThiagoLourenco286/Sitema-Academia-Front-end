"use client"

import { useState } from "react"
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/src/components/ui/dialog"
import { Button } from "@/src/components/ui/button"
import { CircleFadingArrowUp } from "lucide-react";

interface UpdateAlunoModalProps {
    ficha: {
        id: string
        titulo: string | null
        fichaTreino: string
        matricula: string
    }
    updateFichaAction: (formData: FormData) => Promise<void>
}

export function UpdateAlunoModal({
    ficha,
    updateFichaAction,
}: UpdateAlunoModalProps) {
    const [open, setOpen] = useState(false)

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-lime-400 ">
                    <CircleFadingArrowUp />
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Atualizar Ficha</DialogTitle>
                </DialogHeader>

                <form
                    action={async (formData: FormData) => {
                        await updateFichaAction(formData)
                        setOpen(false)
                    }}
                    className="space-y-4"
                >
                    <input type="hidden" name="fichaId" value={ficha.id} />
                    <input type="hidden" name="matriculaId" value={ficha.matricula} />

                    <div>
                        <label className="text-sm font-medium">Título</label>
                        <input
                            name="titulo"
                            defaultValue={ficha.titulo ?? ""}
                            className="w-full border p-2 rounded"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Ficha de Treino</label>
                        <input
                            name="fichaTreino"
                            defaultValue={ficha.fichaTreino}
                            className="w-full border p-2 rounded"
                        />
                    </div>

                    <DialogFooter>
                        <Button type="submit" className="w-full">
                            Salvar alterações
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
