import type { NativeInputProps } from '@/components/inputs/InputWrapper';
import TextInput from '@/components/inputs/TextInput';

export default function NumberInput(props: NativeInputProps) {
    return <TextInput type="number" step="any" {...props} />;
}
