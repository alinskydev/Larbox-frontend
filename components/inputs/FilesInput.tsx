import UploadInput, { type UploadInputProps } from '@/components/inputs/UploadInput';

export default function FilesInput(props: UploadInputProps) {
    return <UploadInput isMultiple {...props} />;
}
