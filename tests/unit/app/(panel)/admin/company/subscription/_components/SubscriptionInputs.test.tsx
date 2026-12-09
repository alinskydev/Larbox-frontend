import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import SubscriptionInputs from '@/app/(panel)/admin/company/subscription/_components/SubscriptionInputs';
import FormScope from '@/components/form/FormScope';
import LocaleProvider from '@/components/providers/LocaleProvider';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

describe('SubscriptionInputs', () => {
    it('fills the fields and the limits from the subscription', () => {
        render(
            <LocaleProvider
                locale="ru"
                translations={{}}
                enums={{ Company: { SubscriptionRecordLimit: { users: 'Пользователи' } } }}
            >
                <FormScope record={{ name: 'Premium', description: 'For big companies', record_limits: { users: 50 } }}>
                    <SubscriptionInputs />
                </FormScope>
            </LocaleProvider>,
        );

        expect(screen.getByLabelText('name')).toHaveValue('Premium');
        expect(screen.getByLabelText('description')).toHaveValue('For big companies');
        expect(screen.getByLabelText('record_limits.users')).toHaveValue(50);
    });
});
