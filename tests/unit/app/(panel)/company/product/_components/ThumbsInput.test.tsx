import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ThumbsInput from '@/app/(panel)/company/product/_components/ThumbsInput';
import FormScope from '@/components/form/FormScope';

const thumbs = {
    original: { raw: 'https://example.com/a.png' },
    scaleDown_100: { raw: 'https://example.com/100/a.png' },
    scaleDown_500: { raw: 'https://example.com/500/a.png' },
};

describe('ThumbsInput', () => {
    it('shows the saved images by their thumbnails and keeps them', () => {
        render(
            <FormScope record={{ image_list: ['a.png'], image_list_thumbs: [thumbs] }}>
                <ThumbsInput name="image_list" thumbsName="image_list_thumbs" isMultiple />
            </FormScope>,
        );

        expect(screen.getByLabelText('image_list')).toHaveAttribute('name', 'image_list[]');
        expect(document.querySelector('img')).toHaveAttribute('src', 'https://example.com/100/a.png');
        expect(document.querySelector('input[name="image_list_old_keys"]')).toHaveValue('[0]');
    });

    it('renders an empty single image input without thumbnails', () => {
        render(
            <FormScope record={{ image: null, image_thumbs: [] }}>
                <ThumbsInput name="image" thumbsName="image_thumbs" />
            </FormScope>,
        );

        expect(screen.getByLabelText('image')).toHaveAttribute('name', 'image');
        expect(document.querySelector('img')).not.toBeInTheDocument();
        expect(document.querySelector('input[name="image_old_keys"]')).toHaveValue('[]');
    });
});
