import { render, screen } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import RootLayout, { metadata } from '@/app/layout';
import FieldLabel from '@/components/elements/FieldLabel';
import { getSystem } from '@/lib/utils/system';

vi.mock('next/font/google', () => ({ Onest: () => ({ className: 'font' }) }));
vi.mock('@/lib/utils/system', () => ({ getSystem: vi.fn() }));

type Html = ReactElement<{ lang: string; children: ReactElement<{ children: ReactNode }> }>;

describe('Root layout', () => {
    it('hides the panel from search engines', () => {
        expect(metadata.robots).toEqual({ index: false, follow: false });
    });

    it('sets the language and gives the field names from the system to the translations', async () => {
        vi.mocked(getSystem).mockResolvedValue({ enums: {}, translations: { fields: { name: 'Название' } } });

        const html = (await RootLayout({ children: <FieldLabel name="name" /> })) as Html;

        render(html.props.children.props.children);

        expect(html.props.lang).toBe('en');
        expect(screen.getByText('Название')).toBeInTheDocument();
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('warns when the system is not loaded', async () => {
        vi.mocked(getSystem).mockResolvedValue({ enums: {}, translations: { fields: {} }, isFailed: true });

        const html = (await RootLayout({ children: null })) as Html;

        render(html.props.children.props.children);

        expect(screen.getByRole('alert')).toHaveTextContent('На сервере что-то не так, попробуйте позже');
    });
});
