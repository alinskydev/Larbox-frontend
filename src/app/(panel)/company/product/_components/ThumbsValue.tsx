import type { ReactNode } from 'react';
import ImagesValue from '@/components/values/ImagesValue';
import type { Thumbs } from '@/lib/models/product';
import type { Image } from '@/lib/types/image';
import type { ValueProps } from '@/lib/types/props';
import { toArray } from '@/lib/utils/data';

interface Props extends ValueProps<Thumbs | Thumbs[]> {
    hasZoom?: boolean;
}

export function toImages(value?: Thumbs | Thumbs[] | null): Image[] {
    return toArray(value).map((thumbs) => ({
        original: thumbs.original,
        scaleDown_100: { webp: thumbs.scaleDown_100.raw },
    }));
}

export default function ThumbsValue({ value, hasZoom = false }: Props): ReactNode {
    return <ImagesValue value={toImages(value)} hasZoom={hasZoom} />;
}
