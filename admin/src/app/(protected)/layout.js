import { getAdmin } from '@/lib/dal';
import { AppSidebar } from '@/components/AppSidebar';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/kit/Sidebar';
import { Separator } from '@/components/kit/Separator';

export default async function ProtectedLayout({ children }) {
    const admin = await getAdmin();

    return (
        <SidebarProvider>
            <AppSidebar admin={admin} />
            <SidebarInset>
                <header className="flex h-14 items-center gap-2 border-b px-4">
                    <SidebarTrigger />
                    <Separator orientation="vertical" className="h-4" />
                </header>
                <main className="flex-1 p-6">{children}</main>
            </SidebarInset>
        </SidebarProvider>
    );
}