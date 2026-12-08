import type { ReactNode } from 'react';
import UploadInput, { type UploadInputProps } from '@/components/inputs/UploadInput';

export default function FilesInput(props: UploadInputProps): ReactNode {
    return <UploadInput isMultiple {...props} />;
}
