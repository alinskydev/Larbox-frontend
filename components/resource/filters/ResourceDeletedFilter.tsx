import type { ReactNode } from 'react';
import SelectInput from '@/components/inputs/SelectInput';
import Can from '@/components/layout/Can';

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
