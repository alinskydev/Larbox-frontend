import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

const cookieValues = vi.hoisted(() => new Map<string, string>());

vi.mock('next/headers', () => {
    const cookieStore = {
        get: (name: string) => (cookieValues.has(name) ? { name, value: cookieValues.get(name) } : undefined),
        set: vi.fn((name: string, value: string) => cookieValues.set(name, value)),
        delete: vi.fn((cookie: string | { name: string }) =>
            cookieValues.delete(typeof cookie === 'string' ? cookie : cookie.name),
        ),
    };

    return { cookies: async () => cookieStore, headers: vi.fn(async () => new Headers()) };
});

vi.mock('next/navigation', () => {
    const router = { replace: vi.fn(), refresh: vi.fn() };

    return {
        notFound: vi.fn(() => {
            throw new Error('NEXT_NOT_FOUND');
        }),
        redirect: vi.fn(() => {
            throw new Error('NEXT_REDIRECT');
        }),
        usePathname: vi.fn(() => '/'),
        useRouter: () => router,
    };
});

vi.mock('@/lib/utils/api', () => ({
    get: vi.fn(),
    request: vi.fn(),
}));

vi.mock('@/lib/utils/actions', () => ({
    authAs: vi.fn(),
    downloadFile: vi.fn(),
    logout: vi.fn(),
    saveToken: vi.fn(),
    searchRecords: vi.fn(),
    sendRequest: vi.fn(),
    setLocale: vi.fn(),
}));

vi.mock('@/lib/utils/locale', async () => {
    const { replacePlaceholders } = await import('@/lib/utils/data');

    return {
        getLocale: async () => 'en',
        getTranslations: async () => ({}),
        getTranslator: async () => replacePlaceholders,
    };
});

Element.prototype.scrollIntoView = vi.fn();
URL.createObjectURL = vi.fn((file: File) => `blob:${file.name}`);
URL.revokeObjectURL = vi.fn();

afterEach(() => {
    cleanup();
    cookieValues.clear();
});
