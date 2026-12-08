import type { ReactNode } from 'react';
import FileInput, { type FileInputProps } from '@/components/inputs/FileInput';

export default function ImageInput(props: FileInputProps): ReactNode {
    return <FileInput accept=".jpg,.png,.webp" isImage {...props} />;
}
