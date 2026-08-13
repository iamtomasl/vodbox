'use client';

import { Settings2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/kit/Button';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuGroup,
    DropdownMenuSeparator,
    DropdownMenuCheckboxItem,
} from '@/components/kit/DropdownMenu';

export function DataTableViewOptions({ table }) {
    const t = useTranslations('DataTable');

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={
                    <Button variant="outline" size="sm" className="ml-auto hidden h-8 lg:flex">
                        <Settings2 className="h-4 w-4" />
                        {t('view')}
                    </Button>
                }
            />
            <DropdownMenuContent align="end" className="w-[180px]">
                <DropdownMenuGroup>
                    <DropdownMenuLabel>{t('toggleColumns')}</DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                {table
                    .getAllColumns()
                    .filter((column) => typeof column.accessorFn !== 'undefined' && column.getCanHide())
                    .map((column) => (
                        <DropdownMenuCheckboxItem
                            key={column.id}
                            checked={column.getIsVisible()}
                            onCheckedChange={(value) => column.toggleVisibility(!!value)}
                        >
                            {column.columnDef.meta?.label ?? column.id}
                        </DropdownMenuCheckboxItem>
                    ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}