'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { resetPasswordAction } from '@/actions/auth';
import { AuthCard } from '@/components/AuthCard';
import { Button } from '@/components/kit/Button';
import { Input } from '@/components/kit/Input';
import { Field, FieldLabel, FieldError } from '@/components/kit/Field';
import { Alert } from '@/components/kit/Alert';

const initialState = { success: false, errors: {}, message: null };

export function ResetPasswordForm({ token, email }) {
    const t = useTranslations('Auth.resetPassword');
    const [state, formAction, isPending] = useActionState(resetPasswordAction, initialState);

    if (state.success) {
        return (
            <AuthCard title={t('title')}>
                <Alert>{state.message}</Alert>
                <Link href="/login" className="text-sm text-muted-foreground">
                    {t('backToLogin')}
                </Link>
            </AuthCard>
        );
    }

    return (
        <AuthCard title={t('title')}>
            <form action={formAction} className="space-y-4">
                {state.message && (
                    <Alert variant="destructive">{state.message}</Alert>
                )}

                <input type="hidden" name="token" value={token} />
                <input type="hidden" name="email" value={email} />

                <Field data-invalid={Boolean(state.errors?.password)}>
                    <FieldLabel htmlFor="password">{t('password')}</FieldLabel>
                    <Input
                        id="password"
                        name="password"
                        type="password"
                        required
                        autoComplete="new-password"
                        aria-invalid={Boolean(state.errors?.password)}
                    />
                    {state.errors?.password && <FieldError>{state.errors.password[0]}</FieldError>}
                </Field>

                <Field>
                    <FieldLabel htmlFor="password_confirmation">{t('passwordConfirmation')}</FieldLabel>
                    <Input
                        id="password_confirmation"
                        name="password_confirmation"
                        type="password"
                        required
                        autoComplete="new-password"
                    />
                </Field>

                <Button type="submit" disabled={isPending} className="w-full">
                    {t('submit')}
                </Button>
            </form>
        </AuthCard>
    );
}