import LinkValue from '@/components/values/LinkValue';
import type { ValueProps } from '@/types/props';

export default function EmailValue({ value }: ValueProps<string>) {
    return <LinkValue value={value} href={`mailto:${value}`} />;
}
