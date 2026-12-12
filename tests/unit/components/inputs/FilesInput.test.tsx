import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import FilesInput from '@/components/inputs/FilesInput';

describe('FilesInput', () => {
    it('keeps the old files next to the new ones', async () => {
        const user = userEvent.setup();
        render(
            <FormScope record={{ files: ['https://example.com/1.pdf'] }}>
                <FilesInput name="files" />
            </FormScope>,
        );

        await user.upload(screen.getByLabelText('files'), [new File(['a'], 'a.pdf'), new File(['b'], 'b.pdf')]);

        expect(screen.getByLabelText('files')).toHaveAttribute('name', 'files[]');
        expect(screen.getByRole('link', { name: 'Ссылка №1' })).toBeInTheDocument();
        expect(screen.getByText('a.pdf')).toBeInTheDocument();
        expect(screen.getByText('b.pdf')).toBeInTheDocument();
    });
});
