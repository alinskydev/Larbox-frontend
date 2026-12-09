'use client';

import type { ReactNode } from 'react';
import RecordInput from '@/components/inputs/RecordInput';
import { useLocale } from '@/components/providers/LocaleProvider';

export default function OptionsInput(): ReactNode {
    const { locale } = useLocale();

    return (
        <RecordInput
            name="options"
            url="common/record/product_option"
            urlField="value"
            relationField={`name.${locale}`}
            isMultiple
        />
    );
}
