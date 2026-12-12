import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import LanguageUpdatePage from '@/app/(panel)/admin/system/language/[id]/update/page';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';

const language = {
    id: 1,
    name: 'English',
    code: 'en',
    image: { original: { raw: 'https://example.com/en.png' }, scaleDown_100: { webp: 'https://example.com/en.webp' } },
    updated_at: '2026-12-09 10:00:00',
};

describe('Admin language update page', () => {
    it('fills the form and saves the language', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(language);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <LanguageUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('admin/system/language/1');
        expect(screen.getByRole('heading', { name: 'English' })).toBeInTheDocument();
        expect(screen.getByLabelText('name')).toHaveValue('English');
        expect(screen.getByLabelText('image')).toBeInTheDocument();
        expect(document.querySelector('a[href="https://example.com/en.png"] img')).toHaveAttribute(
            'src',
            'https://example.com/en.webp',
        );
        expect(screen.queryByRole('button', { name: 'Убрать' })).not.toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/admin/system/language'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'admin/system/language/1',
            expect.any(FormData),
            expect.any(String),
        );
    });
});
