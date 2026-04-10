import { Header } from "@/src/components/header"
import { NavBar } from "@/src/components/nav-bar"
import { ScrollArea, ScrollBar } from "@/src/components/ui/scroll-area"
import { cookies } from "next/headers"
import { redirect, RedirectType } from "next/navigation"

export default async function AppLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    const token = (await cookies()).get('token')?.value

    if (token == null) {
        redirect('/auth/sign-in', RedirectType.push)
    }

    return (
        <div className="grid grid-cols-[250px_1fr] h-screen bg-background">
            <NavBar />

            <div className="flex flex-col min-h-0">
                <Header />

                <ScrollArea className="flex-1 min-h-0">
                    <main className="px-8 pt-8 pb-8">
                        {children}
                    </main>
                    <ScrollBar orientation="vertical" />
                </ScrollArea>
            </div>
        </div>
    )
}