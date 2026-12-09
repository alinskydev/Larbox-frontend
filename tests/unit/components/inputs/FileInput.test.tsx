import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import FileInput from '@/components/inputs/FileInput';

describe('FileInput', () => {
    it('keeps the old file until it is removed', async () => {
        render(
            <FormScope record={{ file: 'https://example.com/file.pdf' }}>
                <FileInput name="file" />
            </FormScope>,
        );

        const oldKeys = document.querySelector('input[name="file_old_keys"]');

        expect(screen.getByRole('link', { name: 'Ссылка' })).toHaveAttribute('href', 'https://example.com/file.pdf');
        expect(oldKeys).toHaveValue('[0]');

        await userEvent.click(screen.getByRole('button', { name: 'Убрать' }));

        expect(screen.queryByRole('link')).not.toBeInTheDocument();
        expect(oldKeys).toHaveValue('[]');
    });

    it('hides the old file when a new one is chosen', async () => {
        render(
            <FormScope record={{ file: 'https://example.com/file.pdf' }}>
                <FileInput name="file" />
            </FormScope>,
        );

        await userEvent.upload(screen.getByLabelText('file'), new File(['new'], 'new.pdf'));

        expect(screen.queryByRole('link')).not.toBeInTheDocument();
        expect(screen.getByText('new.pdf')).toBeInTheDocument();
    });

    it('numbers the old files and keeps the removed ones out of the keys', async () => {
        render(
            <FormScope record={{ files: ['https://example.com/1.pdf', 'https://example.com/2.pdf'] }}>
                <FileInput name="files" isMultiple />
            </FormScope>,
        );

        await userEvent.click(screen.getAllByRole('button', { name: 'Убрать' })[0]!);

        expect(screen.getByLabelText('files')).toHaveAttribute('name', 'files[]');
        expect(screen.queryByRole('link', { name: 'Ссылка №1' })).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Ссылка №2' })).toBeInTheDocument();
        expect(document.querySelector('input[name="files_old_keys"]')).toHaveValue('[1]');
    });
});
