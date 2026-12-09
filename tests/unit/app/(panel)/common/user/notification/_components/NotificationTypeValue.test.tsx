import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import NotificationTypeValue from '@/app/(panel)/common/user/notification/_components/NotificationTypeValue';
import LocaleProvider from '@/components/providers/LocaleProvider';

describe('NotificationTypeValue', () => {
    it('shows the label of the type from the enums', () => {
        render(
            <LocaleProvider
                locale="ru"
                translations={{}}
                enums={{ User: { NotificationType: { message: 'Сообщение' } } }}
            >
                <NotificationTypeValue value="message" />
            </LocaleProvider>,
        );

        expect(screen.getByText('Сообщение')).toBeInTheDocument();
    });

    it('shows the type without the enums', () => {
        render(<NotificationTypeValue value="message" />);

        expect(screen.getByText('message')).toBeInTheDocument();
    });

    it('renders nothing without the value', () => {
        const { container } = render(<NotificationTypeValue value="" />);

        expect(container).toBeEmptyDOMElement();
    });
});
