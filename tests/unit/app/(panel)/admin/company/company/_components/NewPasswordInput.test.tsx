import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import NewPasswordInput from '@/app/(panel)/admin/company/company/_components/NewPasswordInput';

describe('NewPasswordInput', () => {
    it('keeps the old password while the field is empty', () => {
        render(<NewPasswordInput name="password" hasPassword />);

        expect(screen.getByLabelText('password')).toHaveAttribute('data-skip-empty');
        expect(screen.getByLabelText('password')).toHaveAttribute('placeholder', '••••••••');
    });

    it('sends the empty password after the old one is removed', async () => {
        const user = userEvent.setup();
        render(<NewPasswordInput name="password" hasPassword />);

        await user.click(screen.getByRole('button', { name: 'Убрать' }));

        expect(screen.getByLabelText('password')).not.toHaveAttribute('data-skip-empty');
        expect(screen.queryByRole('button', { name: 'Убрать' })).not.toBeInTheDocument();
    });

    it('sends the empty password without the old one', () => {
        render(<NewPasswordInput name="password" />);

        expect(screen.getByLabelText('password')).not.toHaveAttribute('data-skip-empty');
        expect(screen.queryByRole('button', { name: 'Убрать' })).not.toBeInTheDocument();
    });
});
