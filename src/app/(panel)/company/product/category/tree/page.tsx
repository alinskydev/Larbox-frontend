import type { ReactNode } from 'react';
import CategoryTree from '@/app/(panel)/company/product/category/_components/CategoryTree';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import type { Category } from '@/lib/models/product';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function CategoryTreePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/product/category';
    const categories = await get<Category[]>(`${url}/tree`);

    return (
        <>
            <PageHeader title={__('Дерево категорий')} backUrl={`/${url}`}>
                <Can permission={`${url}/move`}>
                    <Button href={`/${url}/move`} color="primary">
                        {__('Переместить')}
                    </Button>
                </Can>
            </PageHeader>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs empty:before:content-['—'] md:p-6">
                <CategoryTree url={url} categories={categories} />
            </div>
        </>
    );
}
