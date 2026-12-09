import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import RowsInput from '@/components/inputs/RowsInput';
import TextInput from '@/components/inputs/TextInput';

function renderRows(): void {
    render(
        <FormScope record={{ rows: [{ title: 'First' }, { title: 'Second' }] }} errors={{ rows: ['Rows error'] }}>
            <RowsInput name="rows">
                <TextInput name="title" />
            </RowsInput>
        </FormScope>,
    );
}

function getTitles(): HTMLInputElement[] {
    return screen.getAllByLabelText<HTMLInputElement>('rows.*.title');
}

describe('RowsInput', () => {
    it('renders the rows of the record with their numbers in the names', () => {
        renderRows();

        expect(getTitles().map(({ value }) => value)).toEqual(['First', 'Second']);
        expect(getTitles().map(({ name }) => name)).toEqual(['rows.0.title', 'rows.1.title']);
        expect(screen.getByText('Rows error')).toBeInTheDocument();
    });

    it('adds an empty row', async () => {
        renderRows();

        await userEvent.click(screen.getByRole('button', { name: 'Добавить' }));

        expect(getTitles().map(({ value }) => value)).toEqual(['First', 'Second', '']);
    });

    it('removes a row and renumbers the rest', async () => {
        renderRows();

        await userEvent.click(screen.getAllByRole('button', { name: 'Убрать' })[0]!);

        expect(getTitles().map(({ value }) => value)).toEqual(['Second']);
        expect(getTitles().map(({ name }) => name)).toEqual(['rows.0.title']);
    });

    it('moves a row with the arrow keys', async () => {
        renderRows();

        screen.getAllByTitle('Перетащите или нажмите ↑ ↓')[0]!.focus();
        await userEvent.keyboard('{ArrowDown}');

        expect(getTitles().map(({ value }) => value)).toEqual(['Second', 'First']);
        expect(getTitles().map(({ name }) => name)).toEqual(['rows.0.title', 'rows.1.title']);
    });
});
