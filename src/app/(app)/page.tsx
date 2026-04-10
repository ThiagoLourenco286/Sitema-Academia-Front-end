import { Button } from "@/src/components/ui/button"
import { Card, CardDescription, CardFooter, CardTitle } from "@/src/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/src/components/ui/dialog"
import { getAdminDashboardAction } from "@/src/http/get-home"
import { BanknoteArrowUp, ClockArrowDownIcon, ClockArrowUpIcon, Dumbbell, Eye, Plus, Users } from "lucide-react"

import CreateAluno from "./alunos/create-aluno/page"

export default async function AdminDashboardPage() {
  const dashboard = await getAdminDashboardAction()

  return (
    <div className="space-y-6">
      <div className="flex py-2 justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Dashboard Administrativo</h1>
          <span className="text-muted-foreground text-sm">
            Bem vindo de volta! Aqui esta o resumo de hoje.
          </span>
        </div>
        <div className="flex gap-5">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-lime-400 hover:bg-lime-500 cursor-pointer">
                <Eye className="mr-2 size-4" />
                View Planos
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle className="text-muted-foreground">
                  Segue todos os planos que possuimos na academia IRONPULSE
                </DialogTitle>
              </DialogHeader>
              {dashboard.planos.map(plano => (
                <Card className="px-5" key={plano.id} >
                  <CardTitle title="Ativos" className="flex justify-between items-center">
                    <Dumbbell className="bg-zinc-800 p-2 size-10 rounded-lg border text-lime-400" />
                    <div className="text-lime-500 flex flex-col gap-2 items-end">
                      {plano.nome}
                      <span>
                        {plano.faturamento.toFixed(2)}
                      </span>
                    </div>
                  </CardTitle>
                  <CardDescription className="text-sm">{`R$ ${plano.valor}`}</CardDescription>
                </Card>
              ))}
            </DialogContent>
          </Dialog>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-lime-400 hover:bg-lime-500 cursor-pointer">
                <Plus className="mr-2 size-4" />
                Novo Aluno
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>
                  Crie um novo Aluno!
                </DialogTitle>
              </DialogHeader>
              <CreateAluno />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card className="px-5">
          <CardTitle title="Alunos" >
            <Users className="bg-zinc-800 p-2 size-10 rounded-lg border hover:text-lime-400" />
          </CardTitle>
          <CardDescription className="text-xs">TOTAL DE ALUNOS</CardDescription>
          <CardFooter className="text-3xl ">{dashboard.alunos.total}</CardFooter>
        </Card>

        <Card className="px-5" >
          <CardTitle title="Ativos" className="flex justify-between items-center">
            <ClockArrowUpIcon className="bg-zinc-800 p-2 size-10 rounded-lg border text-lime-400" />
            <div className="text-lime-500">
              {`${dashboard.alunos.percentualAtivos.toFixed(1)}%`}
            </div>
          </CardTitle>
          <CardDescription className="text-xs">TOTAL DE ALUNOS ATIVOS</CardDescription>
          <CardFooter className="text-3xl">{dashboard.alunos.ativos}</CardFooter>
        </Card>

        <Card className="px-5" >
          <CardTitle title="Cancelados">
            <ClockArrowDownIcon className="bg-zinc-800 p-2 size-10 rounded-lg border text-red-400" />
          </CardTitle>
          <CardDescription className="text-xs">TOTAL DE ALUNOS CANCELADOS</CardDescription>
          <CardFooter className="text-3xl ">{dashboard.alunos.cancelados}</CardFooter>
        </Card>

        <Card className="px-5" >
          <CardTitle title="Vencidos">
            <ClockArrowDownIcon className="bg-zinc-800 p-2 size-10 rounded-lg border" />
          </CardTitle>
          <CardDescription className="text-xs">TOTAL DE ALUNOS VENCIDOS</CardDescription>
          <CardFooter className="text-3xl ">{dashboard.alunos.vencidos}</CardFooter>
        </Card>

        <Card className="px-5">
          <CardTitle title="Faturamento">
            <BanknoteArrowUp className="bg-zinc-800 p-2 size-10 rounded-lg border text-lime-400" />
          </CardTitle>
          <CardDescription className="text-xs">FATURAMENTO TOTAL</CardDescription>
          <CardFooter className="text-3xl ">{`R$ ${dashboard.faturamentoTotal.toFixed(2)}`}</CardFooter>
        </Card>
      </div>
    </div>
  )
}
