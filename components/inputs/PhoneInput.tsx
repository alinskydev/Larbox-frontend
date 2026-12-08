import type { NativeInputProps } from '@/components/inputs/InputWrapper';
import TextInput from '@/components/inputs/TextInput';

export default function PhoneInput(props: NativeInputProps) {
    return <TextInput type="tel" placeholder="998xxyyyzzzz" {...props} />;
}
