import type { ReactNode } from 'react';
import type { NativeInputProps } from '@/components/inputs/particles/InputWrapper';
import TextInput from '@/components/inputs/TextInput';

export default function PhoneInput(props: NativeInputProps): ReactNode {
    return <TextInput type="tel" placeholder="998xxyyyzzzz" {...props} />;
}
