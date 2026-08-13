'use client';

import { useCallback, useMemo, useState, useTransition } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useTable } from '@tanstack/react-table';
import { useTranslations } from 'next-intl';
import { Inbox } from 'lucide-react';
import { manualTableFeaturesConfig } from '@/lib/table-features';
import { useLocalStorageState } from '@/hooks/useLocalStorageState';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/kit/Table';
import { Input } from '@/components/kit/Input';
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from '@/components/kit/Empty';
import { DataTableViewOptions } from './DataTableViewOptions';
import { DataTablePagination } from './DataTablePagination';

export function DataTable({ tableId, columns, data, meta, searchPlaceholder, bulkActions, emptyTitle, emptyDescription }) {
    const t = useTranslations('DataTable');
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();
    const [searchInput, setSearchInput] = useState(searchParams.get('search') ?? '');

    const sortParam = searchParams.get('sort') ?? '';
    const sorting = useMemo(() => {
        if (!sortParam) return [];
        const desc = sortParam.startsWith('-');
        return [{ id: desc ? sortParam.slice(1) : sortParam, desc }];
    }, [sortParam]);

    const [columnVisibility, setColumnVisibility] = useLocalStorageState(`vodbox:table:${tableId}:columns`, {});
    const [rowSelection, setRowSelection] = useState({});

    const updateParams = useCallback(
        (updates) => {
            const params = new URLSearchParams(searchParams.toString());
            Object.entries(updates).forEach(([key, value]) => {
                if (value === null || value === undefined || value === '') {
                    params.delete(key);
                } else {
                    params.set(key, value);
                }
            });
            startTransition(() => router.push(`${pathname}?${params.toString()}`));
        },
        [pathname, router, searchParams],
    );

    function handleSortingChange(updaterOrValue) {
        const next = typeof updaterOrValue === 'function' ? updaterOrValue(sorting) : updaterOrValue;
        const [first] = next;
        updateParams({ sort: first ? `${first.desc ? '-' : ''}${first.id}` : null, page: null });
    }

    function handleSearchSubmit(event) {
        event.preventDefault();
        updateParams({ search: searchInput || null, page: null });
    }

    const table = useTable({
        features: manualTableFeaturesConfig,
        data,
        columns,
        manualSorting: true,
        manualPagination: true,
        rowCount: meta.total,
        onSortingChange: handleSortingChange,
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        state: {
            sorting,
            columnVisibility,
            rowSelection,
            pagination: { pageIndex: meta.currentPage - 1, pageSize: meta.perPage },
        },
    });

    const rows = table.getRowModel().rows;
    const selectedRows = table.getFilteredSelectedRowModel().rows;

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2">
                <form onSubmit={handleSearchSubmit}>
                    <Input
                        placeholder={searchPlaceholder ?? t('search')}
                        value={searchInput}
                        onChange={(event) => setSearchInput(event.target.value)}
                        className="max-w-sm"
                    />
                </form>

                <div className="flex flex-1 items-center gap-2">
                    {selectedRows.length > 0 && bulkActions && (
                        <>
                            <span className="text-sm text-muted-foreground">{t('selected', { count: selectedRows.length })}</span>
                            {bulkActions(selectedRows.map((row) => row.original))}
                        </>
                    )}
                </div>

                <DataTableViewOptions table={table} />
            </div>

            <div className="overflow-hidden rounded-md border" data-pending={isPending || undefined}>
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <TableHead key={header.id}>
                                        {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {rows.length ? (
                            rows.map((row) => (
                                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            <table.FlexRender cell={cell} />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-64">
                                    <Empty>
                                        <EmptyHeader>
                                            <EmptyMedia variant="icon">
                                                <Inbox />
                                            </EmptyMedia>
                                            <EmptyTitle>{emptyTitle ?? t('emptyTitle')}</EmptyTitle>
                                            <EmptyDescription>{emptyDescription ?? t('emptyDescription')}</EmptyDescription>
                                        </EmptyHeader>
                                    </Empty>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            <DataTablePagination
                table={table}
                onPageChange={(pageIndex) => updateParams({ page: pageIndex === 0 ? null : pageIndex + 1 })}
                onPageSizeChange={(pageSize) => updateParams({ per_page: pageSize, page: null })}
            />
        </div>
    );
}