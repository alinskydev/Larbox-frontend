import type { ReactNode } from 'react';
import DateInput from '@/components/inputs/DateInput';
import type { NativeInputProps } from '@/components/inputs/particles/InputWrapper';

export default function DateTimeInput(props: NativeInputProps): ReactNode {
    return <DateInput hasTime {...props} />;
}
