import OptionsInput, { type OptionsInputProps } from '@/components/inputs/OptionsInput';

export default function CheckboxListInput(props: OptionsInputProps) {
    return <OptionsInput type="checkbox" {...props} />;
}
