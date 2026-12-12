import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import type { ApiResponse } from '@/lib/types/response';

describe('SubmitButton', () => {
    it('is disabled while the form is sending', async () => {
        const user = userEvent.setup();
        let finish: (response: ApiResponse) => void = () => {};
        const action = vi.fn(
            () =>
                new Promise<ApiResponse>((resolve) => {
                    finish = resolve;
                }),
        );

        render(
            <Form action={action} redirectUrl="/">
                <SubmitButton>Save</SubmitButton>
            </Form>,
        );

        expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();

        await user.click(screen.getByRole('button', { name: 'Save' }));

        await waitFor(() => expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled());
        expect(action).toHaveBeenCalledTimes(1);

        finish({ ok: false, status: 400, data: { message: 'Error' } });

        await waitFor(() => expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled());
    });
});
