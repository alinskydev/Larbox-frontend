import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import ImagesInput from '@/components/inputs/ImagesInput';

describe('ImagesInput', () => {
    it('shows the previews of all the new images', async () => {
        render(<ImagesInput name="images" />);

        await userEvent.upload(screen.getByLabelText('images'), [
            new File(['a'], 'a.png', { type: 'image/png' }),
            new File(['b'], 'b.png', { type: 'image/png' }),
        ]);

        expect(screen.getByLabelText('images')).toHaveAttribute('name', 'images[]');
        expect(document.querySelector('img[src="blob:a.png"]')).toBeInTheDocument();
        expect(document.querySelector('img[src="blob:b.png"]')).toBeInTheDocument();
    });
});
