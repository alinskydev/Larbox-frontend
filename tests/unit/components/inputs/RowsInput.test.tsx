import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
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
        const user = userEvent.setup();
        renderRows();

        await user.click(screen.getByRole('button', { name: 'Добавить' }));

        expect(getTitles().map(({ value }) => value)).toEqual(['First', 'Second', '']);
    });

    it('removes a row and renumbers the rest', async () => {
        const user = userEvent.setup();
        renderRows();

        await user.click(screen.getAllByRole('button', { name: 'Убрать' })[0]!);

        expect(getTitles().map(({ value }) => value)).toEqual(['Second']);
        expect(getTitles().map(({ name }) => name)).toEqual(['rows.0.title']);
    });

    it('moves a row with the arrow keys', async () => {
        const user = userEvent.setup();
        renderRows();

        screen.getAllByTitle('Перетащите или нажмите ↑ ↓')[0]!.focus();
        await user.keyboard('{ArrowDown}');

        expect(getTitles().map(({ value }) => value)).toEqual(['Second', 'First']);
        expect(getTitles().map(({ name }) => name)).toEqual(['rows.0.title', 'rows.1.title']);
    });

    it('does not move a row beyond the list or by other keys', async () => {
        const user = userEvent.setup();
        renderRows();

        screen.getAllByTitle('Перетащите или нажмите ↑ ↓')[0]!.focus();
        await user.keyboard('{ArrowUp}{ArrowLeft}');

        expect(getTitles().map(({ value }) => value)).toEqual(['First', 'Second']);
    });

    it('moves a row by dragging until the pointer is released', () => {
        renderRows();

        const handle = screen.getAllByTitle('Перетащите или нажмите ↑ ↓')[0]!;
        const list = handle.parentElement!.parentElement!;
        list.setPointerCapture = vi.fn();

        fireEvent.pointerDown(handle, { button: 0, pointerId: 1 });
        fireEvent.pointerMove(list, { clientY: 100 });

        expect(list.setPointerCapture).toHaveBeenCalledWith(1);
        expect(getTitles().map(({ value }) => value)).toEqual(['Second', 'First']);

        fireEvent.lostPointerCapture(list);
        fireEvent.pointerMove(list, { clientY: -100 });

        expect(getTitles().map(({ value }) => value)).toEqual(['Second', 'First']);
    });

    it('does not drag a row by a button other than the main one', () => {
        renderRows();

        const handle = screen.getAllByTitle('Перетащите или нажмите ↑ ↓')[0]!;
        const list = handle.parentElement!.parentElement!;
        list.setPointerCapture = vi.fn();

        fireEvent.pointerDown(handle, { button: 2, pointerId: 1 });
        fireEvent.pointerMove(list, { clientY: 100 });

        expect(list.setPointerCapture).not.toHaveBeenCalled();
        expect(getTitles().map(({ value }) => value)).toEqual(['First', 'Second']);
    });
});
