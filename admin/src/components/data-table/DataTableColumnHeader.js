'use client';

import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react';
import { Button } from '@/components/kit/Button';

export function DataTableColumnHeader({ column, title, className = '' }) {
    if (!column.getCanSort()) {
        return <div className={className}>{title}</div>;
    }

    const sorted = column.getIsSorted();

    return (
        <Button variant="ghost" size="sm" onClick={() => column.toggleSorting()} className={`h-8 gap-2 ${className}`}>
            <span>{title}</span>
            {sorted === 'desc' ? (
                <ArrowDown className="h-4 w-4" />
            ) : sorted === 'asc' ? (
                <ArrowUp className="h-4 w-4" />
            ) : (
                <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
            )}
        </Button>
    );
}