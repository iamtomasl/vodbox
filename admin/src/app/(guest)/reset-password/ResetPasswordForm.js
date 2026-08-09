'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { resetPasswordAction } from '@/actions/auth';
import { Button } from '@/components/kit/Button';
import { Input } from '@/components/kit/Input';
import { Label } from '@/components/kit/Label';
import { Alert } from '@/components/kit/Alert';
import { FieldError } from '@/components/kit/FieldError';

const initialState = { success: false, errors: {}, message: null };

export function ResetPasswordForm({ token, email }) {
    const t = useTranslations('Auth.resetPassword');
    const [state, formAction, isPending] = useActionState(resetPasswordAction, initialState);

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

            <input type="hidden" name="token" value={token} />
            <input type="hidden" name="email" value={email} />

            <div>
                <Label htmlFor="password">{t('password')}</Label>
                <Input id="password" name="password" type="password" required autoComplete="new-password" />
                <FieldError messages={state.errors?.password} />
            </div>

            <div>
                <Label htmlFor="password_confirmation">{t('passwordConfirmation')}</Label>
                <Input id="password_confirmation" name="password_confirmation" type="password" required autoComplete="new-password" />
            </div>

            <Button type="submit" disabled={isPending} className="w-full">
                {t('submit')}
            </Button>
        </form>
    );
}