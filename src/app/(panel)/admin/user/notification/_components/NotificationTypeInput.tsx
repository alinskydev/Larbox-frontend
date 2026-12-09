'use client';

import type { ReactNode } from 'react';
import SelectInput from '@/components/inputs/SelectInput';
import { useLocale } from '@/components/providers/LocaleProvider';

export default function NotificationTypeInput({ name }: { name: string }): ReactNode {
    const { enums } = useLocale();
    const { announcement = 'announcement', message = 'message' } = enums.User?.NotificationType ?? {};

    return <SelectInput name={name} options={{ 'announcement': announcement, 'message': message }} />;
}
