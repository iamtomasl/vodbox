'use client';

import { useEffect, useState } from 'react';

export function useLocalStorageState(key, defaultValue) {
    const [value, setValue] = useState(defaultValue);
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        try {
            const stored = window.localStorage.getItem(key);
            if (stored !== null) {
                setValue(JSON.parse(stored));
            }
        } catch {
            // malformed or inaccessible storage — fall back to the default
        } finally {
            setIsHydrated(true);
        }
    }, [key]);

    useEffect(() => {
        if (!isHydrated) return;

        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // storage full/unavailable — it's a UI preference, fail silently
        }
    }, [key, value, isHydrated]);

    return [value, setValue];
}