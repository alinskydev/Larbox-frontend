import type { ReactNode } from 'react';
import type { InputProps } from '@/components/inputs/InputWrapper';
import RangeInput from '@/components/inputs/RangeInput';

export default function NumberRangeInput(props: InputProps): ReactNode {
    return <RangeInput type="number" {...props} />;
}
