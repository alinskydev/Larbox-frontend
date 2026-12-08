import type { ReactNode } from 'react';
import type { NativeInputProps } from '@/components/inputs/particles/InputWrapper';
import TextInput from '@/components/inputs/TextInput';

export default function EmailInput(props: NativeInputProps): ReactNode {
    return <TextInput inputMode="email" {...props} />;
}
