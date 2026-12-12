import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import FileInput from '@/components/inputs/FileInput';

describe('FileInput', () => {
    it('keeps the old file until it is removed', async () => {
        const user = userEvent.setup();
        render(
            <FormScope record={{ file: 'https://example.com/file.pdf' }}>
                <FileInput name="file" />
            </FormScope>,
        );

        const oldKeys = document.querySelector('input[name="file_old_keys"]');

        expect(screen.getByRole('link', { name: 'Ссылка' })).toHaveAttribute('href', 'https://example.com/file.pdf');
        expect(oldKeys).toHaveValue('[0]');

        await user.click(screen.getByRole('button', { name: 'Убрать' }));

        expect(screen.queryByRole('link')).not.toBeInTheDocument();
        expect(oldKeys).toHaveValue('[]');
    });

    it('keeps the old file without the remove button when it is not removable', () => {
        render(
            <FormScope record={{ file: 'https://example.com/file.pdf' }}>
                <FileInput name="file" isRemovable={false} />
            </FormScope>,
        );

        expect(screen.getByRole('link', { name: 'Ссылка' })).toHaveAttribute('href', 'https://example.com/file.pdf');
        expect(screen.queryByRole('button', { name: 'Убрать' })).not.toBeInTheDocument();
    });

    it('hides the old file when a new one is chosen', async () => {
        const user = userEvent.setup();
        render(
            <FormScope record={{ file: 'https://example.com/file.pdf' }}>
                <FileInput name="file" />
            </FormScope>,
        );

        await user.upload(screen.getByLabelText('file'), new File(['new'], 'new.pdf'));

        expect(screen.queryByRole('link')).not.toBeInTheDocument();
        expect(screen.getByText('new.pdf')).toBeInTheDocument();
    });

    it('numbers the old files and keeps the removed ones out of the keys', async () => {
        const user = userEvent.setup();
        render(
            <FormScope record={{ files: ['https://example.com/1.pdf', 'https://example.com/2.pdf'] }}>
                <FileInput name="files" isMultiple />
            </FormScope>,
        );

        await user.click(screen.getAllByRole('button', { name: 'Убрать' })[0]!);

        expect(screen.getByLabelText('files')).toHaveAttribute('name', 'files[]');
        expect(screen.queryByRole('link', { name: 'Ссылка №1' })).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Ссылка №2' })).toBeInTheDocument();
        expect(document.querySelector('input[name="files_old_keys"]')).toHaveValue('[1]');
    });

    it('shows the old images from the preview field by the preview path', () => {
        const record = {
            image_list: ['products/a.png'],
            image_list_thumbs: [
                {
                    original: { raw: 'https://example.com/a.png' },
                    scaleDown_100: { raw: 'https://example.com/100/a.png' },
                },
            ],
        };

        render(
            <FormScope record={record}>
                <FileInput
                    name="image_list"
                    previewName="image_list_thumbs"
                    previewPath="scaleDown_100.raw"
                    isMultiple
                    isImage
                />
            </FormScope>,
        );

        expect(document.querySelector('img')).toHaveAttribute('src', 'https://example.com/100/a.png');
        expect(document.querySelector('img')?.closest('a')).toHaveAttribute('href', 'https://example.com/a.png');
        expect(screen.getByLabelText('image_list')).toHaveAttribute('name', 'image_list[]');
        expect(document.querySelector('input[name="image_list_old_keys"]')).toHaveValue('[0]');
    });

    it('shows the old file again when the chosen files are cleared', async () => {
        const user = userEvent.setup();
        render(
            <FormScope record={{ file: 'https://example.com/file.pdf' }}>
                <FileInput name="file" />
            </FormScope>,
        );

        await user.upload(screen.getByLabelText('file'), new File(['new'], 'new.pdf'));
        fireEvent.change(screen.getByLabelText('file'), { target: { files: null } });

        expect(screen.getByRole('link', { name: 'Ссылка' })).toBeInTheDocument();
        expect(screen.queryByText('new.pdf')).not.toBeInTheDocument();
    });
});
