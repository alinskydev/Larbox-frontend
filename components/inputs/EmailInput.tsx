import type { NativeInputProps } from '@/components/inputs/InputWrapper';
import TextInput from '@/components/inputs/TextInput';

export default function EmailInput(props: NativeInputProps) {
    return <TextInput inputMode="email" {...props} />;
}
