import { getAdmin } from '@/lib/dal';

export default async function ProtectedLayout({ children }) {
    const admin = await getAdmin();

    return (
        <div className="flex min-h-screen">
            <aside className="w-56 border-r p-4">
                <p className="font-semibold">vodbox admin</p>
                {admin && <p className="text-sm text-muted-foreground">{admin.name}</p>}
            </aside>
            <main className="flex-1 p-6">{children}</main>
        </div>
    );
}