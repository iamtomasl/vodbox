import { getTranslations } from 'next-intl/server';
import { requireAdmin } from '@/lib/dal';
import { logoutAction } from '@/actions/auth';
import { Button } from '@/components/kit/Button';

export default async function DashboardPage() {
    const t = await getTranslations('Dashboard');
    const admin = await requireAdmin();

    return (
        <div className="space-y-4">
            <p>{t('welcome', { name: admin.name })}</p>
            <form action={logoutAction}>
                <Button type="submit" variant="outline">
                    {t('logout')}
                </Button>
            </form>
        </div>
    );
}