import { Button } from "@/src/components/ui/button"
import { getAlunoDetails } from "@/src/http/get-aluno-details"
import { ArrowLeftCircle } from "lucide-react"
import Link from "next/link"
import { DeleteButton } from "./delete-button"
import { UpdateAlunoModal } from "./update-button-modal"
import { updateAlunoAction } from "./update-aluno-action"
import { Card, CardDescription, CardTitle } from "@/src/components/ui/card"

interface PageProps {
    params: {
        alunoId: string
    }
}

export default async function AlunoDetailsPage({ params }: PageProps) {

    const { alunoId } = await params

    const { aluno } = await getAlunoDetails(alunoId)

    return (
        <div>
            <div className="flex items-center justify-between">
                <Button asChild variant='link'>
                    <Link href={'/alunos'}>
                        <ArrowLeftCircle className="size-5 text-lime-400" />
                    </Link>
                </Button>

                <DeleteButton alunoId={aluno.id} />

            </div>
            <div className="space-y-4 p-4">
                <Card className="px-10">
                    <CardTitle className="space-y-2">
                        <h1 className="text-2xl font-bold">{aluno.name}</h1>
                        <p>Matricula: {aluno.matricula}</p>
                        <p>Status: {aluno.status} </p>
                    </CardTitle>
                    <CardDescription>
                        <div className="flex flex-col">
                            <span> Tipo : {aluno.plano.tipo}</span>
                            <span>R$: {aluno.plano.valor} </span>
                            <span> Duração: {new Date(aluno.plano.ducaraoDias).toLocaleDateString("pt-br")}</span>
                        </div>
                    </CardDescription>
                </Card>

                <Card className="px-10">
                    <CardTitle className="flex justify-between items-center">
                        <h5>Dados pessoais</h5>

                        <UpdateAlunoModal
                            aluno={{
                                ...aluno,
                                status: aluno.status as "ATIVO" | "VENCIDO" | "CANCELADO",
                                plano: aluno.plano.tipo
                            }}
                            dataDeNascimentoDefault={new Date(aluno.dataDeNascimento)
                                .toISOString()
                                .slice(0, 10)}
                            updateAlunoAction={updateAlunoAction}
                        />
                    </CardTitle>
                    <CardDescription>
                        <h1>{aluno.name}</h1>
                        <p>CPF: {aluno.cadastroDePessoasFisicas}</p>
                        <p>Nascimento: {new Date(aluno.dataDeNascimento).toLocaleDateString("pt-BR")}</p>
                    </CardDescription>
                </Card>

                <Card className="px-10">
                    <CardTitle>
                        <strong>Fichas:</strong>
                    </CardTitle>
                    <CardDescription>
                        {aluno.fichas.length === 0 ? (
                            <p className="text-zinc-400 mt-2">Nenhuma ficha cadastrada</p>
                        ) : (
                            <div className="space-y-2">
                                {aluno.fichas.map((ficha) => (
                                    <div key={ficha.id} className="mt-2" >
                                        <p className="text-white">{ficha.titulo}</p>
                                        <p className="text-white">{ficha.fichaTreino}</p>
                                        <p className="text-white">Professor: {ficha.professor.name}</p>
                                        <p className="text-white">
                                            Email Professor: {ficha.professor.email}
                                        </p>

                                        <p className="text-white">Data: {new Date(ficha.createdAt).toLocaleDateString("pt-BR")}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardDescription>
                </Card>
            </div>
        </div >
    )
}
