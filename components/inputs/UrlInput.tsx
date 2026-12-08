import type { NativeInputProps } from '@/components/inputs/InputWrapper';
import TextInput from '@/components/inputs/TextInput';

export default function UrlInput(props: NativeInputProps) {
    return <TextInput inputMode="url" placeholder="https://" {...props} />;
}
