import type { ReactNode } from 'react';
import CheckboxInput from '@/components/inputs/CheckboxInput';
import type { NativeInputProps } from '@/components/inputs/particles/InputWrapper';

export const switchClass: string = [
    'h-5 w-9 appearance-none rounded-full bg-gray-300 p-0.5 transition-colors checked:bg-teal-700 disabled:opacity-60',
    'before:block before:size-4 before:rounded-full before:bg-white before:transition-transform checked:before:translate-x-4',
].join(' ');

export default function SwitchInput(props: NativeInputProps): ReactNode {
    return <CheckboxInput inputClass={switchClass} {...props} />;
}
