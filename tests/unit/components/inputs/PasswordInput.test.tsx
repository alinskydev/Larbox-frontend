import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import PasswordInput from '@/components/inputs/PasswordInput';

describe('PasswordInput', () => {
    it('shows and hides the password', async () => {
        render(<PasswordInput name="password" />);

        expect(screen.getByLabelText('password')).toHaveAttribute('type', 'password');

        await userEvent.click(screen.getByTitle('Показать пароль'));

        expect(screen.getByLabelText('password')).toHaveAttribute('type', 'text');

        await userEvent.click(screen.getByTitle('Скрыть пароль'));

        expect(screen.getByLabelText('password')).toHaveAttribute('type', 'password');
    });
});
