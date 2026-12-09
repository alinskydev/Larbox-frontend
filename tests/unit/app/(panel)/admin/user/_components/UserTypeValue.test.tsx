import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UserTypeValue from '@/app/(panel)/admin/user/_components/UserTypeValue';
import LocaleProvider from '@/components/providers/LocaleProvider';

describe('UserTypeValue', () => {
    it('shows the label of the type from the enums', () => {
        render(
            <LocaleProvider locale="ru" translations={{}} enums={{ User: { UserType: { admin: 'Администратор' } } }}>
                <UserTypeValue value="admin" />
            </LocaleProvider>,
        );

        expect(screen.getByText('Администратор')).toBeInTheDocument();
    });

    it('shows the type without the enums', () => {
        render(<UserTypeValue value="admin" />);

        expect(screen.getByText('admin')).toBeInTheDocument();
    });

    it('renders nothing without the value', () => {
        const { container } = render(<UserTypeValue value={null} />);

        expect(container).toBeEmptyDOMElement();
    });
});
