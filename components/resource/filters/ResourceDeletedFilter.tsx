import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import SelectInput from '@/components/inputs/SelectInput';

export default function ResourceDeletedFilter({ url }: { url: string }): ReactNode {
    return (
        <Can permission={`${url}/restore`}>
            <SelectInput
                name="show.0"
                label="Удалённые записи"
                emptyText="Без удалённых"
                options={{ 'with_deleted': 'Вместе с удалёнными', 'only_deleted': 'Только удалённые' }}
            />
        </Can>
    );
}
