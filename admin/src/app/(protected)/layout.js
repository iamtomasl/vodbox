import { redirect } from 'next/navigation';
import { getCurrentAdmin } from '@/actions/auth';

export default async function ProtectedLayout({ children }) {
    const admin = await getCurrentAdmin();

    if (!admin) {
        redirect('/login');
    }

    return (
        <div className="flex min-h-screen">
            <aside className="w-56 border-r p-4 font-semibold">vodbox admin</aside>
            <main className="flex-1 p-6">{children}</main>
        </div>
    );
}