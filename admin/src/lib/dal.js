import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { apiFetch } from './api';
import { getAdminToken } from './session';

export const getAdmin = cache(async () => {
    const token = await getAdminToken();

    if (!token) {
        return null;
    }

    try {
        return await apiFetch('/api/admin/me', { token });
    } catch {
        return null;
    }
});

export async function requireAdmin() {
    const admin = await getAdmin();

    if (!admin) {
        redirect('/login');
    }

    return admin;
}