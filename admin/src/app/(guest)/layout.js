import { Logo } from '@/components/Logo';
import { LocaleSwitcher } from '@/components/LocaleSwitcher';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
            <Logo />
            <LocaleSwitcher />
            {children}
        </div>
    );
}