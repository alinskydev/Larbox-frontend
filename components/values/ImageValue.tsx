import type { ReactNode } from 'react';
import ImagesValue from '@/components/values/ImagesValue';
import type { Image } from '@/types/image';
import type { ValueProps } from '@/types/props';

export default function ImageValue({ value }: ValueProps<Image>): ReactNode {
    return value && <ImagesValue value={[value]} />;
}
