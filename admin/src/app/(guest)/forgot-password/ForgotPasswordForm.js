'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { forgotPasswordAction } from '@/actions/auth';
import { AuthCard } from '@/components/AuthCard';
import { Button } from '@/components/kit/Button';
import { Input } from '@/components/kit/Input';
import { Field, FieldLabel, FieldError } from '@/components/kit/Field';
import { Alert } from '@/components/kit/Alert';

const initialState = { success: false, errors: {}, message: null };

export function ForgotPasswordForm() {
    const t = useTranslations('Auth.forgotPassword');
    const [state, formAction, isPending] = useActionState(forgotPasswordAction, initialState);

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

                <Field data-invalid={Boolean(state.errors?.email)}>
                    <FieldLabel htmlFor="email">{t('email')}</FieldLabel>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        aria-invalid={Boolean(state.errors?.email)}
                    />
                    {state.errors?.email && <FieldError>{state.errors.email[0]}</FieldError>}
                </Field>

                <Button type="submit" disabled={isPending} className="w-full">
                    {t('submit')}
                </Button>

                <Link href="/login" className="block text-center text-sm text-muted-foreground">
                    {t('backToLogin')}
                </Link>
            </form>
        </AuthCard>
    );
}