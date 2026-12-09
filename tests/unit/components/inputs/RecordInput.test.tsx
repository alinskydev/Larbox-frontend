import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import FormScope from '@/components/form/FormScope';
import RecordInput from '@/components/inputs/RecordInput';
import ToastProvider from '@/components/providers/ToastProvider';
import { searchRecords } from '@/lib/utils/actions';

describe('RecordInput', () => {
    it('takes the selected record from the relation without a request', () => {
        render(
            <FormScope record={{ company_id: 5, company: { id: 5, name: 'Larbox' } }}>
                <RecordInput name="company_id" relation="company" url="admin/company/company" urlField="name" />
            </FormScope>,
        );

        expect(screen.getByLabelText('company_id')).toHaveAttribute('placeholder', 'Larbox');
        expect(document.querySelector('input[type="hidden"][name="company_id"]')).toHaveValue('5');
        expect(searchRecords).not.toHaveBeenCalled();
    });

    it('loads the selected records by their IDs without the relation', async () => {
        vi.mocked(searchRecords).mockResolvedValue({ ok: true, status: 200, data: [{ id: 5, name: 'Larbox' }] });

        render(
            <FormScope record={{ company_ids: [5] }}>
                <RecordInput name="company_ids" url="admin/company/company" urlField="name" isMultiple />
            </FormScope>,
        );

        expect(await screen.findByRole('button', { name: 'Larbox ×' })).toBeInTheDocument();
        expect(searchRecords).toHaveBeenCalledWith(
            'admin/company/company',
            'name',
            { 'filter.id[]': ['5'] },
            undefined,
            undefined,
        );
    });

    it('searches with the search text and the params', async () => {
        vi.mocked(searchRecords).mockResolvedValue({ ok: true, status: 200, data: [{ id: 5, name: 'Larbox' }] });

        render(
            <RecordInput
                name="company_id"
                url="admin/company/company"
                urlField="name"
                params={{ 'filter.is_root': '0' }}
            />,
        );

        await userEvent.type(screen.getByLabelText('company_id'), 'Lar');
        await userEvent.click(await screen.findByRole('option', { name: 'Larbox' }));

        expect(searchRecords).toHaveBeenLastCalledWith(
            'admin/company/company',
            'name',
            { 'filter.is_root': '0' },
            'Lar',
            1,
        );
        expect(document.querySelector('input[type="hidden"][name="company_id"]')).toHaveValue('5');
    });

    it('shows the connection error when the search fails', async () => {
        vi.mocked(searchRecords).mockRejectedValue(new Error('fetch failed'));

        render(<RecordInput name="company_id" url="admin/company/company" urlField="name" />);

        await userEvent.click(screen.getByLabelText('company_id'));

        expect(await screen.findByText('Нет связи с сервером')).toBeInTheDocument();
    });

    it('shows the error of the selected records loading in the toast', async () => {
        vi.mocked(searchRecords).mockResolvedValue({ ok: false, status: 403, data: { message: 'Forbidden' } });

        render(
            <ToastProvider>
                <FormScope record={{ company_id: 5 }}>
                    <RecordInput name="company_id" url="admin/company/company" urlField="name" />
                </FormScope>
            </ToastProvider>,
        );

        expect(await screen.findByText('Forbidden')).toBeInTheDocument();
    });
});
