import type { InputProps } from '@/components/inputs/InputWrapper';
import RangeInput from '@/components/inputs/RangeInput';

export default function NumberRangeInput(props: InputProps) {
    return <RangeInput type="number" {...props} />;
}
