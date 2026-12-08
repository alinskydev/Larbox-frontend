import UploadInput, { type UploadInputProps } from '@/components/inputs/UploadInput';

export default function ImagesInput(props: UploadInputProps) {
    return <UploadInput accept=".jpg,.png,.webp" isImage isMultiple {...props} />;
}
