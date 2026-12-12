import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import TagsInput from '@/components/inputs/TagsInput';

describe('TagsInput', () => {
    it('adds a tag on Enter and clears the input', async () => {
        const user = userEvent.setup();
        render(<TagsInput name="tags" />);

        await user.type(screen.getByLabelText('tags'), 'sale{Enter}');

        expect(screen.getByRole('button', { name: 'sale ×' })).toBeInTheDocument();
        expect(document.querySelector('input[type="hidden"][name="tags[]"]')).toHaveValue('sale');
        expect(screen.getByLabelText('tags')).toHaveValue('');
    });

    it('does not add the same tag twice', async () => {
        const user = userEvent.setup();
        render(<TagsInput name="tags" />);

        await user.type(screen.getByLabelText('tags'), 'sale{Enter}sale{Enter}');

        expect(document.querySelectorAll('input[type="hidden"][name="tags[]"]')).toHaveLength(1);
    });

    it('removes a tag by a click', async () => {
        const user = userEvent.setup();
        render(<TagsInput name="tags" />);

        await user.type(screen.getByLabelText('tags'), 'sale{Enter}');
        await user.click(screen.getByRole('button', { name: 'sale ×' }));

        expect(screen.queryByRole('button', { name: 'sale ×' })).not.toBeInTheDocument();
    });
});
