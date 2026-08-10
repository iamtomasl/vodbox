'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { loginAction } from '@/actions/auth';
import { Button } from '@/components/kit/Button';
import { Input } from '@/components/kit/Input';
import { Field, FieldLabel, FieldError } from '@/components/kit/Field';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/kit/Card';
import { Alert } from '@/components/kit/Alert';

const initialState = { errors: {}, message: null };

export function LoginForm() {
    const t = useTranslations('Auth.login');
    const [state, formAction, isPending] = useActionState(loginAction, initialState);

    return (
        <Card className="w-full max-w-sm">
            <CardHeader>
                <CardTitle>{t('title')}</CardTitle>
            </CardHeader>
            <CardContent>
                <form action={formAction} className="space-y-4">
                    {state.message && !state.errors?.email && (
                        <Alert variant="destructive">{state.message}</Alert>
                    )}

                    <Field data-invalid={Boolean(state.errors?.email)}>
                        <FieldLabel htmlFor="email">{t('email')}</FieldLabel>
                        <Input id="email" name="email" type="email" required autoComplete="email" aria-invalid={Boolean(state.errors?.email)} />
                        {state.errors?.email && <FieldError>{state.errors.email[0]}</FieldError>}
                    </Field>

                    <Field data-invalid={Boolean(state.errors?.password)}>
                        <FieldLabel htmlFor="password">{t('password')}</FieldLabel>
                        <Input id="password" name="password" type="password" required autoComplete="current-password" aria-invalid={Boolean(state.errors?.password)} />
                        {state.errors?.password && <FieldError>{state.errors.password[0]}</FieldError>}
                    </Field>

                    <Button type="submit" disabled={isPending} className="w-full">
                        {t('submit')}
                    </Button>

                    <Link href="/forgot-password" className="block text-center text-sm text-muted-foreground">
                        {t('forgotPassword')}
                    </Link>
                </form>
            </CardContent>
        </Card>
    );
}