import type { ReactNode } from 'react';
import UploadInput, { type UploadInputProps } from '@/components/inputs/UploadInput';

export default function ImagesInput(props: UploadInputProps): ReactNode {
    return <UploadInput accept=".jpg,.png,.webp" isMultiple {...props} />;
}
