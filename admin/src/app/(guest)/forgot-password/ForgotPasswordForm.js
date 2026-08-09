'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { forgotPasswordAction } from '@/actions/auth';
import { Button } from '@/components/kit/Button';
import { Input } from '@/components/kit/Input';
import { Label } from '@/components/kit/Label';
import { Alert } from '@/components/kit/Alert';
import { FieldError } from '@/components/kit/FieldError';

const initialState = { success: false, errors: {}, message: null };

export function ForgotPasswordForm() {
    const t = useTranslations('Auth.forgotPassword');
    const [state, formAction, isPending] = useActionState(forgotPasswordAction, initialState);

    if (state.success) {
        return (
            <div className="w-full max-w-sm space-y-4 text-center">
                <Alert>{state.message}</Alert>
                <a href="/login" className="text-sm text-muted-foreground">
                    {t('backToLogin')}
                </a>
            </div>
        );
    }

    return (
        <form action={formAction} className="w-full max-w-sm space-y-4">
            <h1 className="text-2xl font-semibold">{t('title')}</h1>

            {state.message && (
                <Alert variant="destructive">{state.message}</Alert>
            )}

            <div>
                <Label htmlFor="email">{t('email')}</Label>
                <Input id="email" name="email" type="email" required autoComplete="email" />
                <FieldError messages={state.errors?.email} />
            </div>

            <Button type="submit" disabled={isPending} className="w-full">
                {t('submit')}
            </Button>

            <a href="/login" className="block text-center text-sm text-muted-foreground">
                {t('backToLogin')}
            </a>
        </form>
    );
}