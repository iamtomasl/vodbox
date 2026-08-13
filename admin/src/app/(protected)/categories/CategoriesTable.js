'use client';

import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { DataTable } from '@/components/data-table/DataTable';
import { buildColumns } from './columns';

export function CategoriesTable({ data, meta, searchPlaceholder }) {
    const t = useTranslations('Categories.columns');
    const columns = useMemo(() => buildColumns(t), [t]);

    return (
        <DataTable
            tableId="categories"
            columns={columns}
            data={data}
            meta={meta}
            searchPlaceholder={searchPlaceholder}
        />
    );
}