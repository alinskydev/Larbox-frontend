import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LimitInputs from '@/app/(panel)/admin/company/subscription/_components/LimitInputs';
import FormScope from '@/components/form/FormScope';
import LocaleProvider from '@/components/providers/LocaleProvider';

const enums = { Company: { SubscriptionRecordLimit: { users: 'Пользователи', products: 'Товары' } } };

describe('LimitInputs', () => {
    it('renders the field for every limit from the enums', () => {
        render(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <FormScope record={{ record_limits: { users: 10 } }}>
                    <LimitInputs />
                </FormScope>
            </LocaleProvider>,
        );

        expect(screen.getByLabelText('record_limits.users')).toHaveValue(10);
        expect(screen.getByLabelText('record_limits.products')).toHaveValue(0);
    });

    it('renders nothing without the enums', () => {
        const { container } = render(<LimitInputs />);

        expect(container).toBeEmptyDOMElement();
    });
});
