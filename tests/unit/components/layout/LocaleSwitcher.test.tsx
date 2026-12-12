import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import LocaleSwitcher from '@/components/layout/LocaleSwitcher';
import LocaleProvider from '@/components/providers/LocaleProvider';
import { setLocale } from '@/lib/utils/actions';

describe('LocaleSwitcher', () => {
    it('marks the current locale and switches to another one', async () => {
        const user = userEvent.setup();
        render(
            <LocaleProvider locale="en" translations={{}} enums={{}}>
                <LocaleSwitcher />
            </LocaleProvider>,
        );

        expect(screen.getByRole('button', { name: 'en' })).toHaveAttribute('aria-pressed', 'true');
        expect(screen.getByRole('button', { name: 'ru' })).toHaveAttribute('aria-pressed', 'false');

        await user.click(screen.getByRole('button', { name: 'uz' }));

        expect(setLocale).toHaveBeenCalledWith('uz');
    });
});
