import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';
import GlobalErrorPage from '@/app/global-error';
import { defaultLocale } from '@/lib/config/app';

type Html = ReactElement<{ lang: string; children: ReactElement<{ children: ReactElement }> }>;

describe('Global error page', () => {
    it('renders its own document with the error page and retries', async () => {
        const user = userEvent.setup();
        const retry = vi.fn();

        const html = GlobalErrorPage({ error: new Error('Layout error'), retry }) as Html;

        render(html.props.children.props.children);

        expect(html.props.lang).toBe(defaultLocale);
        expect(screen.getByRole('heading', { name: 'Не удалось загрузить страницу' })).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Попробовать снова' }));

        expect(retry).toHaveBeenCalled();
    });
});
