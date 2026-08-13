'use client';

import { ArrowDown, ArrowUp, ChevronsUpDown, EyeOff } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/kit/Button';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
} from '@/components/kit/DropdownMenu';

export function DataTableColumnHeader({ column, title, className = '' }) {
    const t = useTranslations('DataTable');

    if (!column.getCanSort()) {
        return <div className={className}>{title}</div>;
    }

    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <DropdownMenu>
                <DropdownMenuTrigger
                    render={
                        <Button variant="ghost" size="sm" className="-ml-3 h-8 data-[state=open]:bg-accent">
                            <span>{title}</span>
                            {column.getIsSorted() === 'desc' ? (
                                <ArrowDown className="ml-2 h-4 w-4" />
                            ) : column.getIsSorted() === 'asc' ? (
                                <ArrowUp className="ml-2 h-4 w-4" />
                            ) : (
                                <ChevronsUpDown className="ml-2 h-4 w-4" />
                            )}
                        </Button>
                    }
                />
                <DropdownMenuContent align="start">
                    <DropdownMenuItem onClick={() => column.toggleSorting(false)}>
                        <ArrowUp className="h-4 w-4" />
                        {t('asc')}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => column.toggleSorting(true)}>
                        <ArrowDown className="h-4 w-4" />
                        {t('desc')}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => column.toggleVisibility(false)}>
                        <EyeOff className="h-4 w-4" />
                        {t('hide')}
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}