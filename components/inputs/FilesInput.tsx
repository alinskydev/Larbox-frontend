import type { ReactNode } from 'react';
import FileInput, { type FileInputProps } from '@/components/inputs/FileInput';

export default function FilesInput(props: FileInputProps): ReactNode {
    return <FileInput isMultiple {...props} />;
}
