import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { requireAdmin } from '@/lib/dal';
import { apiFetch } from '@/lib/api';
import { getAdminToken } from '@/lib/session';
import { CategoriesTable } from './CategoriesTable';

async function CategoriesTableData({ searchParams }) {
    const params = await searchParams;
    const t = await getTranslations('Categories');

    const query = new URLSearchParams();
    if (params?.page) query.set('page', params.page);
    if (params?.per_page) query.set('per_page', params.per_page);
    if (params?.sort) query.set('sort', params.sort);
    if (params?.search) query.set('search', params.search);

    const token = await getAdminToken();
    const response = await apiFetch(`/api/admin/categories?${query.toString()}`, { token });

    return (
        <CategoriesTable
            data={response.data}
            meta={{
                currentPage: response.meta.current_page,
                lastPage: response.meta.last_page,
                perPage: response.meta.per_page,
                total: response.meta.total,
            }}
            searchPlaceholder={t('searchPlaceholder')}
        />
    );
}

export default async function CategoriesPage({ searchParams }) {
    await requireAdmin();
    const t = await getTranslations('Categories');

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-semibold">{t('title')}</h1>
            <Suspense fallback={null}>
                <CategoriesTableData searchParams={searchParams} />
            </Suspense>
        </div>
    );
}