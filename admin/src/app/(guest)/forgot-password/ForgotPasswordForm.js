'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { forgotPasswordAction } from '@/actions/auth';
import { Button } from '@/components/kit/Button';
import { Input } from '@/components/kit/Input';
import { Field, FieldLabel, FieldError } from '@/components/kit/Field';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/kit/Card';
import { Alert } from '@/components/kit/Alert';

const initialState = { success: false, errors: {}, message: null };

export function ForgotPasswordForm() {
    const t = useTranslations('Auth.forgotPassword');
    const [state, formAction, isPending] = useActionState(forgotPasswordAction, initialState);

    if (state.success) {
        return (
            <Card className="w-full max-w-sm">
                <CardContent className="space-y-4 pt-6 text-center">
                    <Alert>{state.message}</Alert>
                    <Link href="/login" className="text-sm text-muted-foreground">
                        {t('backToLogin')}
                    </Link>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full max-w-sm">
            <CardHeader>
                <CardTitle>{t('title')}</CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
        </Card>
    );
}