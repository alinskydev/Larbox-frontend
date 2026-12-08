import type { ReactNode } from 'react';
import type { ValueProps } from '@/types/props';
import { getLocale } from '@/utils/locale';

interface Props extends ValueProps<string> {
    hasTime?: boolean;
}

export default async function DateValue({ value, hasTime = false }: Props): Promise<ReactNode> {
    const locale = await getLocale();

    if (!value) return null;

    const [date, time = '00:00'] = value.split(' ');

    const text = new Date(`${date}T${time}`).toLocaleString(locale, {
        dateStyle: 'short',
        timeStyle: hasTime ? 'short' : undefined,
    });

    return <span className="text-nowrap">{text}</span>;
}
