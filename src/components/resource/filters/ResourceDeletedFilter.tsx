import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import SuperadminOnly from '@/components/access/SuperadminOnly';
import SelectInput from '@/components/inputs/SelectInput';

interface Props {
    url: string;
    isSuperadminOnly?: boolean;
}

export default function ResourceDeletedFilter({ url, isSuperadminOnly = false }: Props): ReactNode {
    const input = (
        <SelectInput
            name="show.0"
            label="Удалённые записи"
            emptyText="Без удалённых"
            options={{ 'with_deleted': 'Вместе с удалёнными', 'only_deleted': 'Только удалённые' }}
        />
    );

    if (isSuperadminOnly) return <SuperadminOnly>{input}</SuperadminOnly>;

    return <Can permission={`${url}/restore`}>{input}</Can>;
}
