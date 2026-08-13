'use client';

import { createColumnHelper } from '@tanstack/react-table';
import { DataTableColumnHeader } from '@/components/data-table/DataTableColumnHeader';

const columnHelper = createColumnHelper();

export function buildColumns(t) {
    return columnHelper.columns([
        columnHelper.accessor('name', {
            header: ({ column }) => <DataTableColumnHeader column={column} title={t('name')} />,
            meta: { label: t('name') },
        }),
        columnHelper.accessor('shows_count', {
            header: ({ column }) => <DataTableColumnHeader column={column} title={t('shows')} />,
            meta: { label: t('shows') },
            cell: ({ getValue }) => <span className="tabular-nums">{getValue()}</span>,
        }),
        columnHelper.accessor('episodes_count', {
            header: ({ column }) => <DataTableColumnHeader column={column} title={t('episodes')} />,
            meta: { label: t('episodes') },
            cell: ({ getValue }) => <span className="tabular-nums">{getValue()}</span>,
        }),
        columnHelper.accessor('articles_count', {
            header: ({ column }) => <DataTableColumnHeader column={column} title={t('articles')} />,
            meta: { label: t('articles') },
            cell: ({ getValue }) => <span className="tabular-nums">{getValue()}</span>,
        }),
    ]);
}