import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import SearchSelectInput from '@/components/inputs/SearchSelectInput';

const options = { tashkent: 'Tashkent', samarkand: 'Samarkand', bukhara: 'Bukhara' };

describe('SearchSelectInput', () => {
    it('takes the selected option from the record', () => {
        render(
            <FormScope record={{ city: 'samarkand' }}>
                <SearchSelectInput name="city" options={options} />
            </FormScope>,
        );

        expect(screen.getByLabelText('city')).toHaveAttribute('placeholder', 'Samarkand');
        expect(document.querySelector('input[type="hidden"][name="city"]')).toHaveValue('samarkand');
    });

    it('filters the options by the search text case insensitively', async () => {
        const user = userEvent.setup();
        render(<SearchSelectInput name="city" options={options} />);

        await user.type(screen.getByLabelText('city'), 'sam');

        expect((await screen.findAllByRole('option')).map(({ textContent }) => textContent)).toEqual(['Samarkand']);
    });

    it('does not repeat the options at the end of the list', async () => {
        const user = userEvent.setup();
        render(<SearchSelectInput name="city" options={options} />);

        await user.click(screen.getByLabelText('city'));
        await screen.findAllByRole('option');
        fireEvent.scroll(screen.getByRole('listbox'));

        await waitFor(() => expect(screen.queryByText('Загрузка…')).not.toBeInTheDocument());
        expect(screen.getAllByRole('option')).toHaveLength(3);
    });

    it('chooses an option by a click and clears it', async () => {
        const user = userEvent.setup();
        render(<SearchSelectInput name="city" options={options} />);

        await user.click(screen.getByLabelText('city'));
        await user.click(await screen.findByRole('option', { name: 'Bukhara' }));

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        expect(document.querySelector('input[type="hidden"][name="city"]')).toHaveValue('bukhara');

        await user.click(screen.getByTitle('Убрать'));

        expect(document.querySelector('input[type="hidden"][name="city"]')).toHaveValue('');
    });

    it('chooses an option with the keyboard', async () => {
        const user = userEvent.setup();
        render(<SearchSelectInput name="city" options={options} />);

        screen.getByLabelText('city').focus();
        await user.keyboard('{ArrowDown}');
        await screen.findAllByRole('option');
        await user.keyboard('{ArrowDown}{Enter}');

        expect(document.querySelector('input[type="hidden"][name="city"]')).toHaveValue('samarkand');
    });

    it('toggles the options of the multiple select', async () => {
        const user = userEvent.setup();
        render(<SearchSelectInput name="cities" options={options} isMultiple />);

        await user.click(screen.getByLabelText('cities'));
        await user.click(await screen.findByRole('option', { name: 'Tashkent' }));
        await user.click(screen.getByRole('option', { name: 'Bukhara' }));
        await user.click(screen.getByRole('option', { name: 'Tashkent' }));

        expect(screen.getByRole('listbox')).toBeInTheDocument();
        expect(screen.getByRole('option', { name: 'Bukhara' })).toHaveAttribute('aria-selected', 'true');
        expect(
            [...document.querySelectorAll<HTMLInputElement>('input[name="cities[]"]')].map(({ value }) => value),
        ).toEqual(['bukhara']);
    });
});
