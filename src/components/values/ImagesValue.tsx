import type { ReactNode } from 'react';
import ImageValue, { type ImageValueProps } from '@/components/values/ImageValue';
import type { Image } from '@/lib/types/image';

export default function ImagesValue({ value, ...props }: ImageValueProps<Image[]>): ReactNode {
    if (!value?.length) return null;

    return (
        <div className="flex gap-1.5">
            {value.map((image, index) => (
                <ImageValue key={index} value={image} {...props} />
            ))}
        </div>
    );
}
