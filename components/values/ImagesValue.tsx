import type { ReactNode } from 'react';
import type { Image } from '@/types/image';
import type { ValueProps } from '@/types/props';

export default function ImagesValue({ value }: ValueProps<Image[]>): ReactNode {
    if (!value?.length) return null;

    return (
        <div className="flex gap-1.5">
            {value.map((image, index) => (
                <img key={index} src={image.scaleDown_100.webp} alt="" className="size-9 object-contain" />
            ))}
        </div>
    );
}
