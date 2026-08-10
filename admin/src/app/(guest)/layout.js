import { Logo } from '@/components/Logo';
import { LocaleSwitcher } from '@/components/LocaleSwitcher';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
            <div className="fixed right-4 top-4 flex items-center gap-2">
                <LocaleSwitcher />
                <ThemeToggle />
            </div>
            <Logo />
            {children}
        </div>
    );
}

export const dynamic = 'force-dynamic';
export const fetchCache = 'default-no-store';