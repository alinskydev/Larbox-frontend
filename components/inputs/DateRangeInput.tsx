import type { InputProps } from '@/components/inputs/InputWrapper';
import RangeInput from '@/components/inputs/RangeInput';

export default function DateRangeInput(props: InputProps) {
    return <RangeInput type="date" {...props} />;
}
