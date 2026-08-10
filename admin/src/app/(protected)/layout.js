import { getAdmin } from '@/lib/dal';
import { Logo } from '@/components/Logo';
import { LocaleSwitcher } from '@/components/LocaleSwitcher';

export default async function ProtectedLayout({ children }) {
    const admin = await getAdmin();
    console.log({ admin })

    return (
        <div className="flex min-h-screen">
            <aside className="w-56 border-r p-4">
                <Logo iconClassName="h-7 w-7" textClassName="text-base" />
                <LocaleSwitcher />
                {admin && <p className="text-sm text-muted-foreground">{admin.name}</p>}
            </aside>
            <main className="flex-1 p-6">{children}</main>
        </div>
    );
}