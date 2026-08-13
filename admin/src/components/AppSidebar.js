import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { LayoutDashboard, Folder } from 'lucide-react';
import { LogoMark } from '@/components/Logo';
import { UserMenu } from '@/components/UserMenu';
import {
    Sidebar,
    SidebarHeader,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarFooter,
} from '@/components/kit/Sidebar';

export async function AppSidebar({ admin }) {
    const t = await getTranslations('Nav');

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader className="p-3">
                <div className="flex items-center gap-2 px-1 py-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
                    <LogoMark className="h-7 w-7 shrink-0" />
                    <span className="font-semibold tracking-tight lowercase group-data-[collapsible=icon]:hidden">
                        vodbox
                    </span>
                </div>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                    tooltip={t('dashboard')}
                                    render={
                                        <Link href="/dashboard">
                                            <LayoutDashboard />
                                            <span>{t('dashboard')}</span>
                                        </Link>
                                    }
                                />
                            </SidebarMenuItem>

                            <SidebarMenuItem>
                                <SidebarMenuButton
                                    tooltip={t('categories')}
                                    render={
                                        <Link href="/categories">
                                            <Folder />
                                            <span>{t('categories')}</span>
                                        </Link>
                                    }
                                />
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>{admin && <UserMenu admin={admin} />}</SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}