import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import SubmitButton from '@/components/form/SubmitButton';

describe('SubmitButton', () => {
    it('is disabled while the form is sending', async () => {
        render(
            <form action={() => new Promise(() => {})}>
                <SubmitButton>Save</SubmitButton>
            </form>,
        );

        expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();

        await userEvent.click(screen.getByRole('button', { name: 'Save' }));

        expect(await screen.findByRole('button', { name: 'Save' })).toBeDisabled();
    });
});
