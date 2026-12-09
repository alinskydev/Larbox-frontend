import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceAction from '@/components/resource/buttons/ResourceAction';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceField from '@/components/resource/ResourceField';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import DateTimeValue from '@/components/values/DateTimeValue';
import EnumValue from '@/components/values/EnumValue';
import NumberValue from '@/components/values/NumberValue';
import TextValue from '@/components/values/TextValue';
import type { Purchase, PurchaseProduct } from '@/lib/models/trade';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function PurchaseShowPage({ params, searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/purchase';
    const productUrl = 'company/trade/purchase-product';
    const { id } = await params;
    const productParams = await searchParams;
    const [purchase, products] = await Promise.all([
        get<Purchase>(`${url}/${id}`, { 'with[]': ['stock', 'creator.profile'] }),
        get<Paginated<PurchaseProduct>>(productUrl, {
            ...productParams,
            'filter.purchase_id': id,
            'with[]': ['product'],
        }),
    ]);

    const isPending = purchase.status === 'pending';

    return (
        <>
            <PageHeader title={__('Оприходование №:id', { id })} backUrl={`/${url}`}>
                {isPending && (
                    <>
                        <Can permission={`${url}/add-products`}>
                            <Button href={`/${url}/${id}/add-products`}>{__('Добавить товары')}</Button>
                        </Can>
                        <Can permission={`${url}/complete`}>
                            <ResourceAction
                                method="PATCH"
                                url={`${url}/${id}/complete`}
                                confirmText="Завершить оприходование?"
                            >
                                {__('Завершить оприходование')}
                            </ResourceAction>
                        </Can>
                        <Can permission={`${url}/cancel`}>
                            <ResourceAction
                                method="PATCH"
                                url={`${url}/${id}/cancel`}
                                color="danger"
                                confirmText="Отменить оприходование?"
                            >
                                {__('Отменить оприходование')}
                            </ResourceAction>
                        </Can>
                        <Can permission={`${url}/update`}>
                            <Button href={`/${url}/${id}/update`} color="primary">
                                {__('Изменить')}
                            </Button>
                        </Can>
                    </>
                )}
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="status">
                    <EnumValue
                        value={purchase.status}
                        module="Trade"
                        enumName="PurchaseStatus"
                        colors={{ 'pending': 'yellow', 'completed': 'green', 'cancelled': 'red' }}
                    />
                </ResourceField>
                <ResourceField name="stock_id">
                    <TextValue value={purchase.stock?.name} />
                </ResourceField>
                <ResourceField name="batch_id">
                    <TextValue value={purchase.batch_id} />
                </ResourceField>
                <ResourceField name="creator_id">
                    <TextValue value={purchase.creator?.username} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={purchase.created_at} />
                </ResourceField>
                <ResourceField name="updated_at">
                    <DateTimeValue value={purchase.updated_at} />
                </ResourceField>
            </FormSection>

            <h2 className="text-base font-semibold">{__('Товары')}</h2>

            <ResourceTable
                records={products.data}
                columns={{
                    'product_id': (product) => <TextValue value={product.product?.full_name} />,
                    'quantity': (product) => <NumberValue value={product.quantity} decimals={2} />,
                    'purchase_price': (product) => <NumberValue value={product.purchase_price} decimals={2} />,
                    'sale_price': (product) => <NumberValue value={product.sale_price} decimals={2} />,
                }}
                actions={(product) => (
                    <>
                        <ResourceShowButton url={productUrl} record={product} />
                        {isPending && (
                            <Can permission={`${url}/remove-products`}>
                                <ResourceAction
                                    method="PATCH"
                                    url={`${url}/${id}/remove-products`}
                                    data={{ 'product_ids.0': String(product.product_id) }}
                                    color="danger"
                                    title="Убрать"
                                    confirmText="Убрать товар из оприходования?"
                                >
                                    <svg
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.25"
                                        className="size-5"
                                    >
                                        <path d="M2 4h12M6 4V2h4v2M3.5 4l.5 10h8l.5-10M6.5 7v4M9.5 7v4" />
                                    </svg>
                                </ResourceAction>
                            </Can>
                        )}
                    </>
                )}
            />

            <ResourcePagination params={productParams} meta={products.meta} />
        </>
    );
}
