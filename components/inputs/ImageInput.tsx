import UploadInput, { type UploadInputProps } from '@/components/inputs/UploadInput';

export default function ImageInput(props: UploadInputProps) {
    return <UploadInput accept=".jpg,.png,.webp" isImage {...props} />;
}
