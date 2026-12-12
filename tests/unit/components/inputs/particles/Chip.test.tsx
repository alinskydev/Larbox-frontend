import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Chip from '@/components/inputs/particles/Chip';

describe('Chip', () => {
    it('sends the value and is removed by a click', async () => {
        const user = userEvent.setup();
        const remove = vi.fn();

        render(<Chip name="tags[]" value="sale" text="Sale" onRemove={remove} />);

        await user.click(screen.getByRole('button', { name: 'Sale ×' }));

        expect(document.querySelector('input[name="tags[]"]')).toHaveValue('sale');
        expect(remove).toHaveBeenCalled();
    });

    it('is not sent and not removed when disabled', async () => {
        const user = userEvent.setup();
        const remove = vi.fn();

        render(<Chip name="tags[]" value="sale" text="Sale" isDisabled onRemove={remove} />);

        await user.click(screen.getByRole('button', { name: 'Sale ×' }));

        expect(document.querySelector('input[name="tags[]"]')).toBeDisabled();
        expect(remove).not.toHaveBeenCalled();
    });
});
