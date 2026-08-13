'use client';

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/kit/Button';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/kit/Select';

const PAGE_SIZES = [10, 20, 30, 50];

export function DataTablePagination({ table, onPageChange, onPageSizeChange }) {
    const t = useTranslations('DataTable');
    const { pageIndex, pageSize } = table.state.pagination;
    const pageCount = table.getPageCount();

    return (
        <div className="flex items-center justify-between px-2">
            <div className="flex-1 text-sm text-muted-foreground">
                {t('selected', { count: table.getFilteredSelectedRowModel().rows.length })}
            </div>
            <div className="flex items-center space-x-6 lg:space-x-8">
                <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium">{t('rowsPerPage')}</p>
                    <Select value={`${pageSize}`} onValueChange={(value) => onPageSizeChange(Number(value))}>
                        <SelectTrigger className="h-8 w-[70px]">
                            <SelectValue>{pageSize}</SelectValue>
                        </SelectTrigger>
                        <SelectContent side="top">
                            {PAGE_SIZES.map((size) => (
                                <SelectItem key={size} value={`${size}`}>{size}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex w-[100px] items-center justify-center text-sm font-medium">
                    {t('pageOf', { page: pageIndex + 1, total: pageCount })}
                </div>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" size="icon" className="hidden size-8 lg:flex" onClick={() => onPageChange(0)} disabled={pageIndex === 0}><ChevronsLeft className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" className="size-8" onClick={() => onPageChange(pageIndex - 1)} disabled={pageIndex === 0}><ChevronLeft className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" className="size-8" onClick={() => onPageChange(pageIndex + 1)} disabled={pageIndex >= pageCount - 1}><ChevronRight className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" className="hidden size-8 lg:flex" onClick={() => onPageChange(pageCount - 1)} disabled={pageIndex >= pageCount - 1}><ChevronsRight className="h-4 w-4" /></Button>
                </div>
            </div>
        </div>
    );
}