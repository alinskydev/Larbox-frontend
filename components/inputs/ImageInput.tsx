import type { ReactNode } from 'react';
import UploadInput, { type UploadInputProps } from '@/components/inputs/UploadInput';

export default function ImageInput(props: UploadInputProps): ReactNode {
    return <UploadInput accept=".jpg,.png,.webp" {...props} />;
}
