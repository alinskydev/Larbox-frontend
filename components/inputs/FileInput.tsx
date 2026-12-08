import type { ReactNode } from 'react';
import UploadInput, { type UploadInputProps } from '@/components/inputs/UploadInput';

export default function FileInput(props: UploadInputProps): ReactNode {
    return <UploadInput {...props} />;
}
