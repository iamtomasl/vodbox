'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { setLocaleAction } from '@/actions/locale';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/kit/Select';

const LOCALE_LABELS = { cs: 'Čeština', en: 'English', sk: 'Slovenčina' };

export function LocaleSwitcher() {
    const locale = useLocale();
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    function handleChange(nextLocale) {
        startTransition(async () => {
            await setLocaleAction(nextLocale);
            router.refresh();
        });
    }

    return (
        <Select value={locale} onValueChange={handleChange} disabled={isPending}>
            <SelectTrigger aria-label="Language" className="w-32">
                <SelectValue>{LOCALE_LABELS[locale]}</SelectValue>
            </SelectTrigger>
            <SelectContent>
                {Object.entries(LOCALE_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                        {label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}