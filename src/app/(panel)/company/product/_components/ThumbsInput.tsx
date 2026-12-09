'use client';

import type { ReactNode } from 'react';
import { toImages } from '@/app/(panel)/company/product/_components/ThumbsValue';
import FormScope, { useInput } from '@/components/form/FormScope';
import FileInput from '@/components/inputs/FileInput';
import type { Thumbs } from '@/lib/models/product';

interface Props {
    name: string;
    thumbsName: string;
    isMultiple?: boolean;
}

export default function ThumbsInput({ name, thumbsName, isMultiple = false }: Props): ReactNode {
    const thumbs = useInput<Thumbs | Thumbs[]>(thumbsName);

    return (
        <FormScope record={{ [name]: toImages(thumbs.value) }}>
            <FileInput name={name} accept=".jpg,.png,.webp" isImage isMultiple={isMultiple} />
        </FormScope>
    );
}
