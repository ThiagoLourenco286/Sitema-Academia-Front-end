"use client";

import { useState } from "react";
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/src/components/ui/select";
import { Label } from "@/src/components/ui/label";

interface UpdateAlunoModalProps {
    aluno: {
        id: string;
        name: string;
        cadastroDePessoasFisicas: string;
        plano: string;
        status: "ATIVO" | "VENCIDO" | "CANCELADO";
    };
    dataDeNascimentoDefault: string;
    updateAlunoAction: (formData: FormData) => Promise<void>;
}

export function UpdateAlunoModal({
    aluno,
    dataDeNascimentoDefault,
    updateAlunoAction,
}: UpdateAlunoModalProps) {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-lime-400 hover:bg-lime-500 cursor-pointer">
                    Atualizar Dados
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Atualizar Aluno</DialogTitle>
                </DialogHeader>

                <form
                    action={async (formData: FormData) => {
                        await updateAlunoAction(formData);
                        setOpen(false);
                    }}
                    className="space-y-4"
                >
                    <input type="hidden" name="alunoId" value={aluno.id} />

                    <div>
                        <label className="text-sm font-medium">Nome</label>
                        <input
                            name="name"
                            defaultValue={aluno.name}
                            className="w-full border p-2 rounded"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium">CPF</label>
                        <input
                            name="cadastroDePessoasFisicas"
                            defaultValue={aluno.cadastroDePessoasFisicas}
                            className="w-full border p-2 rounded"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Data de nascimento</label>
                        <input
                            type="date"
                            name="dataDeNascimento"
                            defaultValue={dataDeNascimentoDefault}
                            className="w-full border p-2 rounded"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Plano</label>
                        <Select
                            name="plano"
                            defaultValue={aluno.plano}>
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
                    </div>

                    <div className="space-y-4">
                        <Label>Status</Label>
                        <Select name="status" defaultValue={aluno.status}>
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
                            { }
                        </Select>
                    </div>

                    <DialogFooter>
                        <Button type="submit" className="w-full bg-lime-400 hover:bg-lime-500">
                            Salvar alterações
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
