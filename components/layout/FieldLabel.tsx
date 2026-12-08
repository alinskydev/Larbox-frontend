'use client';

import type { ReactNode } from 'react';
import { useLocale } from '@/components/layout/LocaleProvider';

export default function FieldLabel({ name }: { name: string }): ReactNode {
    const { __ } = useLocale();

    return __(name);
}
