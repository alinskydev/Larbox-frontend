import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import SearchSelectInput from '@/components/inputs/SearchSelectInput';

const options = { 'tashkent': 'Tashkent', 'samarkand': 'Samarkand', 'bukhara': 'Bukhara' };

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
        render(<SearchSelectInput name="city" options={options} />);

        await userEvent.type(screen.getByLabelText('city'), 'sam');

        expect((await screen.findAllByRole('option')).map(({ textContent }) => textContent)).toEqual(['Samarkand']);
    });

    it('does not repeat the options at the end of the list', async () => {
        render(<SearchSelectInput name="city" options={options} />);

        await userEvent.click(screen.getByLabelText('city'));
        await screen.findAllByRole('option');
        fireEvent.scroll(screen.getByRole('listbox'));

        await waitFor(() => expect(screen.queryByText('Загрузка…')).not.toBeInTheDocument());
        expect(screen.getAllByRole('option')).toHaveLength(3);
    });

    it('chooses an option by a click and clears it', async () => {
        render(<SearchSelectInput name="city" options={options} />);

        await userEvent.click(screen.getByLabelText('city'));
        await userEvent.click(await screen.findByRole('option', { name: 'Bukhara' }));

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        expect(document.querySelector('input[type="hidden"][name="city"]')).toHaveValue('bukhara');

        await userEvent.click(screen.getByTitle('Убрать'));

        expect(document.querySelector('input[type="hidden"][name="city"]')).toHaveValue('');
    });

    it('chooses an option with the keyboard', async () => {
        render(<SearchSelectInput name="city" options={options} />);

        screen.getByLabelText('city').focus();
        await userEvent.keyboard('{ArrowDown}');
        await screen.findAllByRole('option');
        await userEvent.keyboard('{ArrowDown}{Enter}');

        expect(document.querySelector('input[type="hidden"][name="city"]')).toHaveValue('samarkand');
    });

    it('toggles the options of the multiple select', async () => {
        render(<SearchSelectInput name="cities" options={options} isMultiple />);

        await userEvent.click(screen.getByLabelText('cities'));
        await userEvent.click(await screen.findByRole('option', { name: 'Tashkent' }));
        await userEvent.click(screen.getByRole('option', { name: 'Bukhara' }));
        await userEvent.click(screen.getByRole('option', { name: 'Tashkent' }));

        expect(screen.getByRole('listbox')).toBeInTheDocument();
        expect(screen.getByRole('option', { name: 'Bukhara' })).toHaveAttribute('aria-selected', 'true');
        expect(
            [...document.querySelectorAll<HTMLInputElement>('input[name="cities[]"]')].map(({ value }) => value),
        ).toEqual(['bukhara']);
    });
});
