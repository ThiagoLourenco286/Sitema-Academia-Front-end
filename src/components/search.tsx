'use client'
import { cn } from "@/lib/utils";
import { CircleX, SearchIcon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export function Search() {
    const router = useRouter()
    const searchParms = useSearchParams()

    const query = searchParms.get("q") ?? ''

    const handleSearch = useCallback((event: React.FormEvent) => {
        event.preventDefault()

        if (query?.trim()) {
            router.push(`/alunos?q=${encodeURIComponent(query)}`)
        }
    }, [query, router])

    const handleQuerySeach = (event: React.ChangeEvent<HTMLInputElement>) => {
        const newQuery = event.target.value

        router.push(`/alunos?q=${encodeURIComponent(newQuery)}`, {
            scroll: false
        })
    }

    const resetSearch = () => {
        router.push('/alunos', {
            scroll: false
        })
    }

    return (
        <form onSubmit={handleSearch} className="relative w-fit">
            <SearchIcon className={cn(
                'absolute h-4 w-4 top-1/2 -translate-y-1/2 left-3',
                query ? 'text-lime-400' : ''
            )} />

            <input type="text" value={query} placeholder="Buscar Alunos" onChange={handleQuerySeach}
                className={cn(
                    "outline-none pl-10 border rounded-sm border-gray-300 h-8 text-md transition-all focus-within:ring-1 focus-within:border-lime-400 focus-within:ring-lime-500 placeholder:text-muted-foreground",
                    query ? "border-none focus-within:border-none focus-within:ring-none transition-all" : ''
                )} />

            {query && (
                <CircleX onClick={resetSearch} className="absolute h-4 w-4 top-1/2 -translate-y-1/2 right-3" />
            )}
        </form>
    )
}