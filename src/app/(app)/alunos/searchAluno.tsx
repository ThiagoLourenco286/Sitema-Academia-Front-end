'use client'

import { Card, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Eye, Inbox } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search } from "@/src/components/search"

interface Aluno {
    id: string
    name: string
    matricula: string
    status: string
}

interface Props {
    alunos: Aluno[]
}

export function SearchAlunoClient({ alunos }: Props) {
    const router = useRouter()
    const searchParms = useSearchParams()

    const query = searchParms.get('q')

    const a = query ? alunos.filter((aluno) => aluno.name.toLowerCase().includes(query?.toLowerCase())) : alunos

    const hashSearch = a.length > 0

    return (
        <div className="flex flex-col gap-8">

            <div className="flex items-center justify-between ">
                <h2 className="text-4xl text-lime-500">Alunos</h2>
                <Search />
            </div>

            <div className="grid grid-cols-3 gap-4">
                {a.map((aluno) => (
                    <Card
                        key={aluno.id}
                        className="p-4 space-y-3 cursor-pointer"
                        onClick={() => router.push(`/alunos/${aluno.id}`)}
                    >
                        <CardHeader className="space-y-2">
                            <CardTitle>{aluno.name}</CardTitle>

                            <CardDescription className="flex justify-between">
                                <span>{aluno.matricula}</span>
                                <span>{aluno.status.toUpperCase()}</span>
                            </CardDescription>

                            <span className="flex items-center gap-1 text-sm text-lime-400">
                                Ver Detalhes
                                <Eye className="size-3" />
                            </span>
                        </CardHeader>
                    </Card>
                ))}
            </div>

            {!hashSearch && (
                <div className="container px-8">
                    <div className="flex flex-col items-center justify-center gap-8 border-dashed border-2 border-lime-400 p-8 md:p-12 rounded-lg">
                        <Inbox className="h-12 w-12 text-lime-400" />

                        <p className="text-lime-400 text-center">Nenhum aluno encontrado.</p>
                    </div>
                </div>
            )}
        </div>
    )
}
