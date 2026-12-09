import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import NotificationTypeInput from '@/app/(panel)/admin/user/notification/_components/NotificationTypeInput';
import LocaleProvider from '@/components/providers/LocaleProvider';

describe('NotificationTypeInput', () => {
    it('offers only the types that can be sent with their labels', () => {
        render(
            <LocaleProvider
                locale="ru"
                translations={{}}
                enums={{
                    User: {
                        NotificationType: {
                            announcement: 'Объявление',
                            message: 'Сообщение',
                            excel_export_completed: 'Excel файл собран',
                        },
                    },
                }}
            >
                <NotificationTypeInput name="type" />
            </LocaleProvider>,
        );

        expect(screen.getAllByRole('option').map(({ textContent }) => textContent)).toEqual([
            'Не выбрано',
            'Объявление',
            'Сообщение',
        ]);
    });

    it('shows the types without the enums', () => {
        render(<NotificationTypeInput name="type" />);

        expect(screen.getByRole('option', { name: 'announcement' })).toHaveValue('announcement');
        expect(screen.getByRole('option', { name: 'message' })).toHaveValue('message');
    });
});
