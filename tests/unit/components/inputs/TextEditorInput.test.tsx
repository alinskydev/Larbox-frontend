import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import TextEditorInput from '@/components/inputs/TextEditorInput';

describe('TextEditorInput', () => {
    it('switches between the editor and the source code', async () => {
        render(
            <FormScope record={{ content: '<p>Text</p>' }}>
                <TextEditorInput name="content" />
            </FormScope>,
        );

        expect(screen.getByTitle('content')).toBeVisible();
        expect(screen.getByLabelText('content')).not.toBeVisible();

        await userEvent.click(screen.getByTitle('Исходный код'));

        expect(screen.getByLabelText('content')).toBeVisible();
        expect(screen.getByLabelText('content')).toHaveValue('<p>Text</p>');
        expect(screen.queryByTitle('Жирный')).not.toBeInTheDocument();

        await userEvent.click(screen.getByRole('button', { name: 'Вернуться в редактор' }));

        expect(screen.getByTitle('content')).toBeVisible();
        expect(screen.getByTitle('Жирный')).toBeInTheDocument();
    });
});
