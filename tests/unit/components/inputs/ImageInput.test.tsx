import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import ImageInput from '@/components/inputs/ImageInput';

const image = {
    original: { raw: 'https://example.com/original.jpg' },
    scaleDown_100: { webp: 'https://example.com/small.webp' },
};

describe('ImageInput', () => {
    it('shows the old image linked to the original', () => {
        render(
            <FormScope record={{ image }}>
                <ImageInput name="image" />
            </FormScope>,
        );

        expect(screen.getByRole('link')).toHaveAttribute('href', 'https://example.com/original.jpg');
        expect(screen.getByRole('link').querySelector('img')).toHaveAttribute('src', 'https://example.com/small.webp');
        expect(screen.getByLabelText('image')).toHaveAttribute('accept', '.jpg,.png,.webp');
    });

    it('replaces the old image with the preview of the new one', async () => {
        const user = userEvent.setup();
        render(
            <FormScope record={{ image }}>
                <ImageInput name="image" />
            </FormScope>,
        );

        await user.upload(screen.getByLabelText('image'), new File(['new'], 'new.png', { type: 'image/png' }));

        expect(screen.queryByRole('link')).not.toBeInTheDocument();
        expect(document.querySelector('img[src="blob:new.png"]')).toBeInTheDocument();
    });
});
