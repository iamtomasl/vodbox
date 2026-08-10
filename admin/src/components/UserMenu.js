'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useLocale, useTranslations } from 'next-intl';
import { LogOut, ChevronsUpDown } from 'lucide-react';
import { logoutAction } from '@/actions/auth';
import { setLocaleAction } from '@/actions/locale';
import { Avatar, AvatarFallback } from '@/components/kit/Avatar';
import { SidebarMenuButton } from '@/components/kit/Sidebar';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuGroup,
    DropdownMenuSeparator,
    DropdownMenuItem,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
} from '@/components/kit/DropdownMenu';

const LOCALE_LABELS = { cs: 'Čeština', en: 'English', sk: 'Slovenčina' };

function initials(name) {
    return name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase();
}

export function UserMenu({ admin }) {
    const t = useTranslations('Theme');
    const tNav = useTranslations('Nav');
    const locale = useLocale();
    const router = useRouter();
    const { theme, setTheme } = useTheme();
    const [isPending, startTransition] = useTransition();

    function handleLocaleChange(nextLocale) {
        startTransition(async () => {
            await setLocaleAction(nextLocale);
            router.refresh();
        });
    }

    function handleLogout() {
        startTransition(async () => {
            await logoutAction();
        });
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={
                    <SidebarMenuButton
                        size="lg"
                        disabled={isPending}
                        tooltip={admin.name}
                        className="group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0"
                    >
                        <Avatar className="h-7 w-7 shrink-0">
                            <AvatarFallback>{initials(admin.name)}</AvatarFallback>
                        </Avatar>
                        <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                            <span className="truncate font-medium">{admin.name}</span>
                            <span className="truncate text-xs text-muted-foreground">{admin.email}</span>
                        </div>
                        <ChevronsUpDown className="ml-auto h-4 w-4 group-data-[collapsible=icon]:hidden" />
                    </SidebarMenuButton>
                }
            />
            <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                    <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
                        {admin.email}
                    </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />

                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>{tNav('language')}</DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                        <DropdownMenuRadioGroup value={locale} onValueChange={handleLocaleChange}>
                            {Object.entries(LOCALE_LABELS).map(([value, label]) => (
                                <DropdownMenuRadioItem key={value} value={value}>
                                    {label}
                                </DropdownMenuRadioItem>
                            ))}
                        </DropdownMenuRadioGroup>
                    </DropdownMenuSubContent>
                </DropdownMenuSub>

                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>{tNav('theme')}</DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                        <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
                            <DropdownMenuRadioItem value="light">{t('light')}</DropdownMenuRadioItem>
                            <DropdownMenuRadioItem value="dark">{t('dark')}</DropdownMenuRadioItem>
                            <DropdownMenuRadioItem value="system">{t('system')}</DropdownMenuRadioItem>
                        </DropdownMenuRadioGroup>
                    </DropdownMenuSubContent>
                </DropdownMenuSub>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={handleLogout} variant="destructive">
                    <LogOut className="h-4 w-4" />
                    {tNav('logout')}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}