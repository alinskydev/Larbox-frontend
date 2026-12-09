import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeoMetaInput from '@/app/(panel)/company/product/_components/SeoMetaInput';
import FormScope from '@/components/form/FormScope';

describe('SeoMetaInput', () => {
    it('fills the tags of every language from the parsed meta', () => {
        render(
            <FormScope
                record={{
                    seo_meta_as_array: {
                        ru: [{ name: 'description', content: 'Товар "A" & B' }],
                        en: [],
                        uz: [
                            { property: 'og:title', content: 'Mahsulot' },
                            { name: 'keywords', content: 'a, b' },
                        ],
                    },
                }}
            >
                <SeoMetaInput />
            </FormScope>,
        );

        expect(screen.getByLabelText('seo_meta (RU)')).toHaveValue(
            '<meta name="description" content="Товар &quot;A&quot; &amp; B" />',
        );
        expect(screen.getByLabelText('seo_meta (EN)')).toHaveValue('');
        expect(screen.getByLabelText('seo_meta (UZ)')).toHaveValue(
            '<meta property="og:title" content="Mahsulot" />\n<meta name="keywords" content="a, b" />',
        );
    });

    it('renders empty inputs for a new record', () => {
        render(<SeoMetaInput />);

        expect(screen.getByLabelText('seo_meta (RU)')).toHaveAttribute('name', 'seo_meta.ru');
        expect(screen.getByLabelText('seo_meta (EN)')).toHaveValue('');
    });
});
