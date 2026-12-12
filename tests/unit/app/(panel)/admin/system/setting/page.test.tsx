import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import SettingIndexPage from '@/app/(panel)/admin/system/setting/page';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';

const settings = {
    admin_email: 'info@local.host',
    favicon: 'https://example.com/favicon.png',
    logo: 'https://example.com/logo.png',
    project_name: 'Larbox 2',
};

describe('Admin setting index page', () => {
    it('fills the form and saves the settings', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(settings);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(<SettingIndexPage />);

        expect(get).toHaveBeenCalledWith('admin/system/setting');
        expect(screen.getByRole('heading', { name: 'Настройки' })).toBeInTheDocument();
        expect(screen.getByLabelText('project_name')).toHaveValue('Larbox 2');
        expect(screen.getByLabelText('admin_email')).toHaveValue('info@local.host');
        expect(screen.getByLabelText('logo')).toBeInTheDocument();
        expect(screen.getByLabelText('favicon')).toBeInTheDocument();
        expect(screen.getAllByRole('link', { name: 'Ссылка' })).toHaveLength(2);
        expect(screen.queryByRole('button', { name: 'Убрать' })).not.toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/admin/system/setting'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'admin/system/setting',
            expect.any(FormData),
            expect.any(String),
        );
    });
});
