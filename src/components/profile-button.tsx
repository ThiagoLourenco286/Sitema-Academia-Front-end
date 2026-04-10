import { LogOut, Slash } from 'lucide-react'
import { auth } from '../auth/auth'
import { ThemeSwitcher } from './theme/theme-switcher'
import { Button } from './ui/button'
import { Separator } from './ui/separator'


function getInitials(name: string): string {
    const initials = name
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase())
        .slice(0, 2)
        .join('')

    return initials
}

export async function ProfileButton() {
    const { user } = await auth()

    return (
        <div className="flex gap-3 items-center">
            <div className='flex flex-col items-end'>
                <span className="text-xs text-muted-foreground">{user.email}</span>
                <span className="text-xs text-muted-foreground font-bold">{user.role}</span>
            </div>
            <span className="text-sm font-medium border p-2 rounded-full bg-zinc-800">
                {getInitials(user.name)}
            </span>
            <Slash className="size-6 -rotate-24" />
            <ThemeSwitcher />
            <Separator orientation='vertical' />
            <Button asChild variant='ghost'>
                <a href="/api/auth/sign-out">
                    <LogOut className="size-4" />
                </a>
            </Button>
        </div>

    )
}