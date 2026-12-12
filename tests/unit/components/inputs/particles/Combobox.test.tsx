import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Combobox from '@/components/inputs/particles/Combobox';

describe('Combobox', () => {
    it('shows the loading error', async () => {
        const user = userEvent.setup();
        const load = vi.fn().mockRejectedValue(new Error('Нет связи с сервером'));

        render(<Combobox name="city" selected={[]} load={load} onChange={vi.fn()} />);

        await user.click(screen.getByLabelText('city'));

        expect(await screen.findByText('Нет связи с сервером')).toBeInTheDocument();
    });

    it('shows the empty result', async () => {
        const user = userEvent.setup();
        render(<Combobox name="city" selected={[]} load={vi.fn().mockResolvedValue([])} onChange={vi.fn()} />);

        await user.click(screen.getByLabelText('city'));

        expect(await screen.findByText('Ничего не найдено')).toBeInTheDocument();
    });

    it('loads the next page at the end of the list', async () => {
        const user = userEvent.setup();
        const load = vi
            .fn()
            .mockResolvedValueOnce([{ id: 1, name: 'Tashkent' }])
            .mockResolvedValue([]);

        render(<Combobox name="city" selected={[]} load={load} onChange={vi.fn()} />);

        await user.click(screen.getByLabelText('city'));
        await screen.findByRole('option', { name: 'Tashkent' });
        fireEvent.scroll(screen.getByRole('listbox'));

        expect(load).toHaveBeenLastCalledWith('', 2);
    });

    it('closes the list on Escape', async () => {
        const user = userEvent.setup();
        render(<Combobox name="city" selected={[]} load={vi.fn().mockResolvedValue([])} onChange={vi.fn()} />);

        await user.click(screen.getByLabelText('city'));
        await user.keyboard('{Escape}');

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('removes the chosen option of the multiple select by its chip', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        const selected = [
            { id: 1, name: 'Tashkent' },
            { id: 2, name: 'Samarkand' },
        ];

        render(<Combobox name="cities" selected={selected} load={vi.fn()} onChange={onChange} isMultiple />);

        await user.click(screen.getByRole('button', { name: 'Tashkent ×' }));

        expect(onChange).toHaveBeenCalledWith([{ id: 2, name: 'Samarkand' }]);
    });

    it('does not open when disabled', async () => {
        const user = userEvent.setup();
        const load = vi.fn();

        render(
            <Combobox name="city" selected={[{ id: 1, name: 'Tashkent' }]} load={load} onChange={vi.fn()} isDisabled />,
        );

        await user.click(screen.getByLabelText('city'));

        expect(load).not.toHaveBeenCalled();
        expect(screen.queryByTitle('Убрать')).not.toBeInTheDocument();
        expect(document.querySelector('input[type="hidden"][name="city"]')).toBeDisabled();
    });

    it('ignores the answer of an outdated request', async () => {
        const user = userEvent.setup();
        let answer: (options: { id: number; name: string }[]) => void = () => {};
        const load = vi
            .fn()
            .mockReturnValueOnce(new Promise((resolve) => (answer = resolve)))
            .mockResolvedValue([{ id: 2, name: 'Samarkand' }]);

        render(<Combobox name="city" selected={[]} load={load} onChange={vi.fn()} />);

        await user.click(screen.getByLabelText('city'));
        await user.type(screen.getByRole('combobox'), 'S');
        await screen.findByRole('option', { name: 'Samarkand' });
        await act(async () => answer([{ id: 1, name: 'Tashkent' }]));

        expect(screen.getAllByRole('option').map(({ textContent }) => textContent)).toEqual(['Samarkand']);
    });

    it('stops loading the pages after an empty page', async () => {
        const user = userEvent.setup();
        const load = vi
            .fn()
            .mockResolvedValueOnce([{ id: 1, name: 'Tashkent' }])
            .mockResolvedValue([]);

        render(<Combobox name="city" selected={[]} load={load} onChange={vi.fn()} />);

        await user.click(screen.getByLabelText('city'));
        await screen.findByRole('option', { name: 'Tashkent' });
        fireEvent.scroll(screen.getByRole('listbox'));
        await waitFor(() => expect(screen.queryByText('Загрузка…')).not.toBeInTheDocument());
        fireEvent.scroll(screen.getByRole('listbox'));

        expect(load).toHaveBeenCalledTimes(2);
    });

    it('opens the closed list only by the arrow keys', async () => {
        const user = userEvent.setup();
        const load = vi.fn().mockResolvedValue([]);

        render(<Combobox name="city" selected={[]} load={load} onChange={vi.fn()} />);

        await user.tab();
        await user.keyboard('{Enter}');

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

        await user.keyboard('{ArrowDown}');

        expect(screen.getByRole('listbox')).toBeInTheDocument();
        expect(load).toHaveBeenCalledTimes(1);
    });

    it('keeps the active option at the edges of the list', async () => {
        const user = userEvent.setup();
        const load = vi.fn().mockResolvedValue([{ id: 1, name: 'Tashkent' }]);

        render(<Combobox name="city" selected={[]} load={load} onChange={vi.fn()} />);

        await user.click(screen.getByLabelText('city'));
        await screen.findByRole('option', { name: 'Tashkent' });
        await user.keyboard('{ArrowUp}{ArrowDown}');

        expect(screen.getByRole('combobox')).toHaveAttribute('aria-activedescendant', 'city_options_0');
    });

    it('chooses nothing on Enter without options', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Combobox name="city" selected={[]} load={vi.fn().mockResolvedValue([])} onChange={onChange} />);

        await user.click(screen.getByLabelText('city'));
        await screen.findByText('Ничего не найдено');
        await user.keyboard('{Enter}');

        expect(onChange).not.toHaveBeenCalled();
        expect(screen.getByRole('listbox')).toBeInTheDocument();
    });

    it('marks the hidden value to be skipped when empty', () => {
        const { container } = render(
            <Combobox name="city" selected={[]} load={vi.fn()} onChange={vi.fn()} data-skip-empty />,
        );

        expect(container.querySelector('input[type="hidden"][name="city"]')).toHaveAttribute('data-skip-empty');
    });
});
