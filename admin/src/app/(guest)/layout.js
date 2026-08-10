import { Logo } from '@/components/Logo';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
            <Logo />
            {children}
        </div>
    );
}