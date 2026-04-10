import { CardSimIcon, LayoutDashboardIcon, Users } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { auth } from "../auth/auth";

export async function Links() {

    const { user } = await auth()

    const isAdmin = user.role === 'ADMIN'

    return (
        <nav className="flex flex-col flex-1 w-full gap-3">

            <Button asChild={isAdmin} className="bg-transparent text-muted-foreground disabled:hover:hover:bg-lime-400 hover:bg-lime-400 hover:text-black disabled:opacity-50 disabled:cursor-not-allowed" disabled={isAdmin}>
                {isAdmin ? (
                    <Link href="/" className="flex justify-start">
                        <span className="flex items-center gap-3">
                            <LayoutDashboardIcon />
                            Dashboard</span>
                    </Link>
                ) : (
                    <Link href="" className="flex items-start justify-start opacity-50">
                        <span className="flex items-center gap-3">
                            <LayoutDashboardIcon />
                            Dashboard (Restrito)</span>
                    </Link>
                )}
            </Button >
            <Button asChild className="bg-transparent text-muted-foreground hover:bg-lime-400 hover:text-black">
                <Link href="/alunos" className="flex justify-start">
                    <span className="flex items-center gap-3">
                        <Users />
                        Alunos</span>
                </Link>
            </Button >

            <Button asChild className="bg-transparent text-muted-foreground hover:bg-lime-400 hover:text-black">
                <Link href="/fichas" className="flex justify-start">
                    <span className="flex items-center gap-3">
                        <CardSimIcon />
                        Fichas de treino</span>
                </Link>
            </Button >

        </nav >
    )
}