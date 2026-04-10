import { Button } from "@/src/components/ui/button"
import { getFichaDetails } from "@/src/http/get-ficha-details"
import { ArrowLeftCircle } from "lucide-react"
import { DeleteButton } from "./delete-button"
import Link from "next/link"
import { UpdateAlunoModal } from "./update-button-modal"
import { updateFichaAction } from "./update-ficha-action"
import { Card, CardFooter, CardTitle } from "@/src/components/ui/card"
import { Separator } from "@/src/components/ui/separator"

interface PageProps {
    params: {
        matriculaId: string
    }
}

export default async function FichasDetailsPage({ params }: PageProps) {
    const { matriculaId } = await params

    const { fichas } = await getFichaDetails(matriculaId)

    return (
        <div>
            <Button asChild className="text-lime-400 bg-transparent hover:bg-transparent">
                <Link href={'/fichas'}>
                    <ArrowLeftCircle className="size-5" />
                </Link>
            </Button>
            <div className="grid grid-cols-2 gap-4 pt-2">
                {fichas.map((ficha) => (
                    <Card className="px-5" key={ficha.id} >
                        <CardTitle className="flex justify-between">
                            <h1 className="text-2xl">{ficha.titulo}</h1>
                            <div className="flex gap-2">
                                <DeleteButton matriculaId={matriculaId} fichaId={ficha.id} />
                                <UpdateAlunoModal
                                    ficha={{
                                        id: ficha.id,
                                        titulo: ficha.titulo,
                                        fichaTreino: ficha.fichaTreino,
                                        matricula: matriculaId,
                                    }}
                                    updateFichaAction={updateFichaAction}
                                />
                            </div>
                        </CardTitle>
                        <Separator />
                        <CardFooter className="flex flex-col items-start">
                            <p className="text-sm pb-5">{ficha.fichaTreino}</p>
                            <Separator />
                            <div className="flex justify-between flex-1 w-full pt-2">
                                <p className="flex flex-col">Professor: <span>{ficha.professor.name}</span></p>
                                <p className="flex flex-col">E-mail: <span>{ficha.professor.email}</span></p>
                            </div>
                            <p className="text-muted-foreground pt-2">Criado em: {new Date(ficha.createdAt).toLocaleDateString("pt-BR")}</p>
                        </CardFooter>

                    </Card>
                ))}
            </div>
        </div>
    )
}
