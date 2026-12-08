import type { ReactNode } from 'react';
import type { NativeInputProps } from '@/components/inputs/InputWrapper';
import TextInput from '@/components/inputs/TextInput';

export default function UrlInput(props: NativeInputProps): ReactNode {
    return <TextInput inputMode="url" placeholder="https://" {...props} />;
}
