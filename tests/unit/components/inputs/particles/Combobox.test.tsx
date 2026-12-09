import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Combobox from '@/components/inputs/particles/Combobox';

describe('Combobox', () => {
    it('shows the loading error', async () => {
        const load = vi.fn().mockRejectedValue(new Error('Нет связи с сервером'));

        render(<Combobox name="city" selected={[]} load={load} onChange={vi.fn()} />);

        await userEvent.click(screen.getByLabelText('city'));

        expect(await screen.findByText('Нет связи с сервером')).toBeInTheDocument();
    });

    it('shows the empty result', async () => {
        render(<Combobox name="city" selected={[]} load={vi.fn().mockResolvedValue([])} onChange={vi.fn()} />);

        await userEvent.click(screen.getByLabelText('city'));

        expect(await screen.findByText('Ничего не найдено')).toBeInTheDocument();
    });

    it('loads the next page at the end of the list', async () => {
        const load = vi
            .fn()
            .mockResolvedValueOnce([{ id: 1, name: 'Tashkent' }])
            .mockResolvedValue([]);

        render(<Combobox name="city" selected={[]} load={load} onChange={vi.fn()} />);

        await userEvent.click(screen.getByLabelText('city'));
        await screen.findByRole('option', { name: 'Tashkent' });
        fireEvent.scroll(screen.getByRole('listbox'));

        expect(load).toHaveBeenLastCalledWith('', 2);
    });

    it('closes the list on Escape', async () => {
        render(<Combobox name="city" selected={[]} load={vi.fn().mockResolvedValue([])} onChange={vi.fn()} />);

        await userEvent.click(screen.getByLabelText('city'));
        await userEvent.keyboard('{Escape}');

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('removes the chosen option of the multiple select by its chip', async () => {
        const onChange = vi.fn();
        const selected = [
            { id: 1, name: 'Tashkent' },
            { id: 2, name: 'Samarkand' },
        ];

        render(<Combobox name="cities" selected={selected} load={vi.fn()} onChange={onChange} isMultiple />);

        await userEvent.click(screen.getByRole('button', { name: 'Tashkent ×' }));

        expect(onChange).toHaveBeenCalledWith([{ id: 2, name: 'Samarkand' }]);
    });

    it('does not open when disabled', async () => {
        const load = vi.fn();

        render(
            <Combobox name="city" selected={[{ id: 1, name: 'Tashkent' }]} load={load} onChange={vi.fn()} isDisabled />,
        );

        await userEvent.click(screen.getByLabelText('city'));

        expect(load).not.toHaveBeenCalled();
        expect(screen.queryByTitle('Убрать')).not.toBeInTheDocument();
        expect(document.querySelector('input[type="hidden"][name="city"]')).toBeDisabled();
    });
});
