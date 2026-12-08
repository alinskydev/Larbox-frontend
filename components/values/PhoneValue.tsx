import LinkValue from '@/components/values/LinkValue';
import type { ValueProps } from '@/types/props';

export default function PhoneValue({ value }: ValueProps<string>) {
    return <LinkValue value={value} href={`tel:+${value}`} />;
}
