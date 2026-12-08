import type { NativeInputProps } from '@/components/inputs/InputWrapper';
import TextInput from '@/components/inputs/TextInput';

export default function PasswordInput(props: NativeInputProps) {
    return <TextInput type="password" autoComplete="new-password" data-skip-empty {...props} />;
}
