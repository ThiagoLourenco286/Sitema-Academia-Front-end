import { isAuthenticated } from '@/src/auth/auth';
import academiaImage from '../../assets/academia-image.svg'
import Image from 'next/image';
import { redirect } from 'next/navigation';

export default async function AuthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    if (await isAuthenticated()) {
        redirect('/')
    }

    return (
        <div className="flex min-h-screen">
            <Image src={academiaImage} alt='Fundo academia' className='max-w-6xl' />
            <div className="flex items-center justify-center w-full bg-zinc-950 border-s-4 border-white">
                <div>
                    {children}
                </div>
            </div>
        </div>
    );
}