import Form from 'next/form';
import type { ReactNode } from 'react';
import FormScope from '@/components/form/FormScope';
import SelectInput from '@/components/inputs/SelectInput';
import Button from '@/components/layout/Button';
import { type Params, toQuery } from '@/utils/query';
import { getTranslator } from '@/utils/locale';
import { getPermissions } from '@/utils/user';

interface Props {
    url: string;
    params: Params;
    children: ReactNode;
}

export default async function ResourceFilters({ url, params, children }: Props): Promise<ReactNode> {
    const __ = await getTranslator();
    const can = await getPermissions();

    const filters = Object.entries(params).map(([name, value]) => [name.replace(/^filter\.|\[\]$/g, ''), value]);

    return (
        <Form key={toQuery(params)} action={`/${url}`} className="flex flex-wrap items-end gap-3">
            <div className="grid min-w-48 flex-1 grid-cols-[repeat(auto-fit,minmax(12rem,1fr))] gap-3">
                <FormScope record={Object.fromEntries(filters)} prefix="filter.">
                    {children}
                </FormScope>

                {can(`${url}/restore`) && (
                    <FormScope record={params}>
                        <SelectInput
                            name="show.0"
                            label="Удалённые записи"
                            emptyText="Без удалённых"
                            options={{ 'with_deleted': 'Вместе с удалёнными', 'only_deleted': 'Только удалённые' }}
                        />
                    </FormScope>
                )}
            </div>

            <Button>{__('Найти')}</Button>
        </Form>
    );
}
