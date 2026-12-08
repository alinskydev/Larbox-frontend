import type { ReactNode } from 'react';
import OptionsInput, { type OptionsInputProps } from '@/components/inputs/OptionsInput';

export default function RadioInput(props: OptionsInputProps): ReactNode {
    return <OptionsInput type="radio" {...props} />;
}
