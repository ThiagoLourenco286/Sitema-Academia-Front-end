import { getAlunos } from "@/src/http/get-alunos"
import { SearchAlunoClient } from "./searchAluno";

export default async function AlunosList() {

    const { alunos } = await getAlunos()

    return (
        <SearchAlunoClient alunos={alunos} />
    )
}
