import { Card, CardFooter, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Separator } from "@/src/components/ui/separator"
import { getFichas } from "@/src/http/get-fichas"
import { Eye, PlusCircle } from "lucide-react"
import Link from "next/link"

export default async function FichasPage() {
    const { fichas } = await getFichas()

    const fichasAgrupadas = Object.values(
        fichas.reduce((acc, ficha) => {
            const key = ficha.aluno.matricula

            if (!acc[key]) {
                acc[key] = {
                    aluno: ficha.aluno,
                    professor: ficha.professor,
                    totalFichas: 0,
                }
            }

            acc[key].totalFichas += 1
            return acc
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        }, {} as Record<string, any>)
    )


    return (
        <div className="grid grid-cols-3 gap-4">
            {fichasAgrupadas.map((item) => (
                <Card key={item.aluno.matricula} >
                    <CardHeader>
                        <CardTitle>{item.aluno.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                            Matrícula: {item.aluno.matricula}
                        </p>
                        <Separator />
                    </CardHeader>
                    <CardFooter className="flex flex-col items-start gap-1">
                        <h5 className="">Professor:</h5>
                        <p className="text-sm text-muted-foreground">Nome: {item.professor.name}</p>
                        <p className="text-sm text-muted-foreground">
                            E-mail: {item.professor.email}
                        </p>

                        <span className="text-sm font-medium mt-2">
                            📄 {item.totalFichas} ficha(s)
                        </span>
                    </CardFooter>
                    <div className="flex justify-between px-6">
                        <Link
                            href={`fichas/fichas-create/${item.aluno.matricula}`}
                            className="text-sm text-lime-400 hover:underline"
                        >
                            <span className="flex items-center gap-1">
                                Criar ficha
                                <PlusCircle className="size-3" />
                            </span>
                        </Link>
                        <Link
                            href={`fichas/details/${item.aluno.matricula}`}
                            className="text-sm text-lime-400  hover:underline"
                        >
                            <span className="flex items-center gap-1">
                                Ver Detalhes
                                <Eye className="size-3" />
                            </span>
                        </Link>
                    </div>
                </Card>
            ))}
        </div>
    )
}
