import type { ReactNode } from 'react';
import type { NativeInputProps } from '@/components/inputs/particles/InputWrapper';
import TextInput from '@/components/inputs/TextInput';

export default function NumberInput(props: NativeInputProps): ReactNode {
    return <TextInput type="number" step="any" {...props} />;
}
