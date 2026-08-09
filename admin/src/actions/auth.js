'use server';

import { redirect } from 'next/navigation';
import { apiFetch, ApiError } from '@/lib/api';
import { setAdminSession, clearAdminSession, getAdminToken } from '@/lib/session';

export async function loginAction(prevState, formData) {
    const email = formData.get('email');
    const password = formData.get('password');

    try {
        const data = await apiFetch('/api/admin/login', {
            method: 'POST',
            body: { email, password },
        });

        await setAdminSession({ token: data.token, locale: data.admin?.locale });
    } catch (error) {
        if (error instanceof ApiError) {
            return { errors: error.errors, message: error.message };
        }

        return { errors: {}, message: 'Something went wrong. Please try again.' };
    }

    redirect('/dashboard');
}

export async function logoutAction() {
    const token = await getAdminToken();

    if (token) {
        await apiFetch('/api/admin/logout', {
            method: 'POST',
            token,
        }).catch(() => null);
    }

    await clearAdminSession();
    redirect('/login');
}

export async function forgotPasswordAction(prevState, formData) {
    const email = formData.get('email');

    try {
        const data = await apiFetch('/api/admin/forgot-password', {
            method: 'POST',
            body: { email },
        });

        return { success: true, message: data.message };
    } catch (error) {
        if (error instanceof ApiError) {
            return { success: false, errors: error.errors, message: error.message };
        }

        return { success: false, errors: {}, message: 'Something went wrong. Please try again.' };
    }
}

export async function resetPasswordAction(prevState, formData) {
    const payload = {
        token: formData.get('token'),
        email: formData.get('email'),
        password: formData.get('password'),
        password_confirmation: formData.get('password_confirmation'),
    };

    try {
        const data = await apiFetch('/api/admin/reset-password', {
            method: 'POST',
            body: payload,
        });

        return { success: true, message: data.message };
    } catch (error) {
        if (error instanceof ApiError) {
            return { success: false, errors: error.errors, message: error.message };
        }

        return { success: false, errors: {}, message: 'Something went wrong. Please try again.' };
    }
}

export async function getCurrentAdmin() {
    const token = await getAdminToken();

    if (!token) {
        return null;
    }

    try {
        return await apiFetch('/api/admin/me', { token });
    } catch (error) {
        return null;
    }
}