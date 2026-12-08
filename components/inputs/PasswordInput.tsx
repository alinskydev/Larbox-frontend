import type { ReactNode } from 'react';
import type { NativeInputProps } from '@/components/inputs/particles/InputWrapper';
import TextInput from '@/components/inputs/TextInput';

export default function PasswordInput(props: NativeInputProps): ReactNode {
    return <TextInput type="password" autoComplete="new-password" data-skip-empty {...props} />;
}
