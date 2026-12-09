import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import CompanyInputs from '@/app/(panel)/admin/company/company/_components/CompanyInputs';
import FormScope from '@/components/form/FormScope';
import { searchRecords } from '@/lib/utils/actions';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const company = {
    name: 'Larbox',
    subscription_id: 1,
    subscription: { id: 1, name: 'Premium' },
    parent_id: 2,
    parent: { id: 2, name: 'Holding' },
    director: { username: 'director@local.host', roles: [{ id: 3, name: 'Director' }] },
    credential: { telegram_chats: [{ name: 'Main', chat_id: 123 }] },
};

describe('CompanyInputs', () => {
    it('fills the fields from the company and its relations without requests', () => {
        render(
            <FormScope record={company}>
                <CompanyInputs />
            </FormScope>,
        );

        expect(screen.getByLabelText('name')).toHaveValue('Larbox');
        expect(screen.getByLabelText('subscription_id')).toHaveAttribute('placeholder', 'Premium');
        expect(screen.getByLabelText('parent_id')).toHaveAttribute('placeholder', 'Holding');
        expect(screen.getByLabelText('director.username')).toHaveValue('director@local.host');
        expect(screen.getByRole('button', { name: 'Director ×' })).toBeInTheDocument();
        expect(screen.getByLabelText('credential.telegram_chats.*.name')).toHaveValue('Main');
        expect(searchRecords).not.toHaveBeenCalled();
    });

    it('disables the parent company when asked', () => {
        render(
            <FormScope record={company}>
                <CompanyInputs isParentDisabled />
            </FormScope>,
        );

        expect(screen.getByLabelText('parent_id')).toBeDisabled();
        expect(document.querySelector('input[type="hidden"][name="parent_id"]')).toBeDisabled();
        expect(screen.getByLabelText('subscription_id')).toBeEnabled();
    });
});
