import { Cog, LayoutDashboard } from "lucide-react";
import { Links } from "./links";
import Image from "next/image";
import logoAcademia from "../assets/logo-academia.svg";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import Link from "next/link";

export async function NavBar() {
    return (
        <div className="flex flex-col px-4 border-r h-screen">
            <div className="flex items-center justify-center">
                <span className="bg-lime-400 p-2 items-center rounded-[14px]">
                    <LayoutDashboard className="text-zinc-800" />
                </span>
                <div>
                    <Image src={logoAcademia} alt="logo" />
                </div>
            </div>
            <div className="flex flex-col justify-between flex-1">
                <div className="flex flex-col gap-5">
                    <span className="text-[12px] text-muted-foreground">MENU PRINCIPAL</span>
                    <Links />
                </div>

                <div className="">
                    <Separator />
                    <Button asChild className="bg-transparent text-muted-foreground hover:bg-transparent hover:text-muted-foreground">
                        <Link href="" className="flex justify-start">
                            <span className="flex items-center gap-3">
                                <Cog />
                                Configurações</span>
                        </Link>
                    </Button >
                </div>
            </div>
        </div>
    )
}