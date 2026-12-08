import type { ReactNode } from 'react';
import OptionsInput, { type OptionsInputProps } from '@/components/inputs/OptionsInput';

export default function CheckboxListInput(props: OptionsInputProps): ReactNode {
    return <OptionsInput type="checkbox" {...props} />;
}
