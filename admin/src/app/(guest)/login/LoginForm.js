'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { loginAction } from '@/actions/auth';
import { Button } from '@/components/kit/Button';
import { Input } from '@/components/kit/Input';
import { Label } from '@/components/kit/Label';
import { Alert } from '@/components/kit/Alert';
import { FieldError } from '@/components/kit/FieldError';

const initialState = { errors: {}, message: null };

export function LoginForm() {
    const t = useTranslations('Auth.login');
    const [state, formAction, isPending] = useActionState(loginAction, initialState);

    return (
        <form action={formAction} className="w-full max-w-sm space-y-4">
            <h1 className="text-2xl font-semibold">{t('title')}</h1>

            {state.message && !state.errors?.email && (
                <Alert variant="destructive">{state.message}</Alert>
            )}

            <div>
                <Label htmlFor="email">{t('email')}</Label>
                <Input id="email" name="email" type="email" required autoComplete="email" />
                <FieldError messages={state.errors?.email} />
            </div>

            <div>
                <Label htmlFor="password">{t('password')}</Label>
                <Input id="password" name="password" type="password" required autoComplete="current-password" />
                <FieldError messages={state.errors?.password} />
            </div>

            <Button type="submit" disabled={isPending} className="w-full">
                {t('submit')}
            </Button>

            <a href="/forgot-password" className="block text-center text-sm text-muted-foreground">
                {t('forgotPassword')}
            </a>
        </form>
    );
}