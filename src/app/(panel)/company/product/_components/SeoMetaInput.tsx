'use client';

import type { ReactNode } from 'react';
import FormScope, { useInput } from '@/components/form/FormScope';
import LocalizedInput from '@/components/inputs/LocalizedInput';
import TextareaInput from '@/components/inputs/TextareaInput';
import type { SeoMeta } from '@/lib/models/product';

export default function SeoMetaInput(): ReactNode {
    const input = useInput<SeoMeta>('seo_meta_as_array');

    const seoMeta = Object.entries(input.value ?? {}).map(([locale, tags]) => {
        const html = tags.map((tag) => {
            const attributes = Object.entries(tag).map(
                ([name, value]) => `${name}="${value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')}"`,
            );

            return `<meta ${attributes.join(' ')} />`;
        });

        return [locale, html.join('\n')];
    });

    return (
        <FormScope record={{ 'seo_meta': Object.fromEntries(seoMeta) }}>
            <LocalizedInput>
                <TextareaInput name="seo_meta" rows={3} />
            </LocalizedInput>
        </FormScope>
    );
}
