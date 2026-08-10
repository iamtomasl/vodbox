import { getAdmin } from '@/lib/dal';
import { Logo } from '@/components/Logo';
import { LocaleSwitcher } from '@/components/LocaleSwitcher';
import { ThemeToggle } from '@/components/ThemeToggle';

export default async function ProtectedLayout({ children }) {
    const admin = await getAdmin();

    return (
        <div className="flex min-h-screen">
            <aside className="w-56 border-r p-4">
                <div>
                    <Logo iconClassName="h-7 w-7" textClassName="text-base" />
                    {admin && <p className="text-sm text-muted-foreground">{admin.name}</p>}
                </div>
                <div className="flex items-center gap-2">
                    <LocaleSwitcher />
                    <ThemeToggle />
                </div>
            </aside>
            <main className="flex-1 p-6">{children}</main>
        </div>
    );
}