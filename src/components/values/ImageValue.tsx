'use client';

import { type ReactNode, useId } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';
import type { Image } from '@/lib/types/image';
import type { ValueProps } from '@/lib/types/props';
import { dataGetText } from '@/lib/utils/data';

export interface ImageValueProps<T> extends ValueProps<T> {
    path?: string;
    hasZoom?: boolean;
}

export default function ImageValue({
    value,
    path = 'scaleDown_100.webp',
    hasZoom = false,
}: ImageValueProps<Image>): ReactNode {
    const { __ } = useLocale();
    const zoomId = useId();

    if (!value) return null;

    const image = <img loading="lazy" src={dataGetText(value, path)} alt="" className="size-9 object-contain" />;

    if (!hasZoom) return image;

    return (
        <>
            <button type="button" title={__('Увеличить')} popoverTarget={zoomId} className="cursor-zoom-in">
                {image}
            </button>

            <div id={zoomId} popover="auto" className="m-auto rounded-lg backdrop:bg-black/60">
                <button type="button" title={__('Закрыть')} popoverTarget={zoomId} className="block cursor-zoom-out">
                    <img
                        loading="lazy"
                        src={value.original.raw}
                        alt=""
                        className="max-h-[90vh] max-w-[90vw] min-w-[50vmin] object-contain"
                    />
                </button>
            </div>
        </>
    );
}
