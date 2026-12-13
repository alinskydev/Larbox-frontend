import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import PurchaseShowPage from '@/app/(panel)/company/trade/purchase/[id]/show/page';
import LocaleProvider from '@/components/providers/LocaleProvider';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const enums = { Trade: { PurchaseStatus: { pending: 'Ожидает' } } };

const purchase = {
    id: 1,
    batch_id: null,
    status: 'pending',
    stock: { name: 'Main' },
    creator: { username: 'director@local.host' },
    created_at: '2026-12-09 10:00:00',
    updated_at: '2026-12-09 11:00:00',
    products: [
        { id: 3, product_id: 5, quantity: 2, purchase_price: 1000, sale_price: 1500, product: { full_name: 'Milk' } },
    ],
};

const permissions = [
    'company.trade.purchase.add-products',
    'company.trade.purchase.complete',
    'company.trade.purchase.cancel',
    'company.trade.purchase.update',
    'company.trade.purchase.remove-products',
    'company.trade.purchase-product.show',
];

describe('Company purchase show page', () => {
    it('requests the purchase with its products and shows them', async () => {
        vi.mocked(get).mockResolvedValue(purchase);

        await renderServer(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <PurchaseShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </LocaleProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/trade/purchase/1', {
            'with[]': ['stock', 'creator.profile', 'products.product'],
        });
        expect(screen.getByRole('heading', { name: 'Оприходование №1' })).toBeInTheDocument();
        expect(screen.getByText('Ожидает')).toBeInTheDocument();
        expect(screen.getByText('Main')).toBeInTheDocument();
        expect(screen.getByText('director@local.host')).toBeInTheDocument();
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['3', 'Milk', '2.00', '1,000.00', '1,500.00', '']);
        expect(screen.queryByRole('button', { name: 'Завершить оприходование' })).not.toBeInTheDocument();
        expect(screen.queryByTitle('Убрать')).not.toBeInTheDocument();
    });

    it('shows an empty table of a purchase without products', async () => {
        vi.mocked(get).mockResolvedValue({ ...purchase, products: undefined });

        await renderServer(
            <PurchaseShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
        );

        expect(screen.getByText('Ничего не найдено')).toBeInTheDocument();
    });

    it('shows the actions of a pending purchase by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(purchase);

        await renderServer(
            <UserProvider user={createUser(permissions)}>
                <PurchaseShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить товары' })).toHaveAttribute(
            'href',
            '/company/trade/purchase/1/add-products',
        );
        expect(screen.getByRole('button', { name: 'Завершить оприходование' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Отменить оприходование' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Изменить' })).toHaveAttribute(
            'href',
            '/company/trade/purchase/1/update',
        );
        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/trade/purchase-product/3/show');
        expect(screen.getByTitle('Убрать')).toBeInTheDocument();
    });

    it('sends the actions of a pending purchase after the confirmation', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(purchase);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });
        vi.spyOn(window, 'confirm').mockReturnValue(true);

        await renderServer(
            <UserProvider user={createUser(permissions)}>
                <PurchaseShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        await user.click(screen.getByRole('button', { name: 'Завершить оприходование' }));
        await user.click(screen.getByRole('button', { name: 'Отменить оприходование' }));
        await user.click(screen.getByTitle('Убрать'));

        expect(window.confirm).toHaveBeenNthCalledWith(1, 'Завершить оприходование?');
        expect(window.confirm).toHaveBeenNthCalledWith(2, 'Отменить оприходование?');
        expect(window.confirm).toHaveBeenNthCalledWith(3, 'Убрать товар из оприходования?');
        expect(vi.mocked(sendRequest).mock.calls.map(([method, url]) => [method, url])).toEqual([
            ['PATCH', 'company/trade/purchase/1/complete'],
            ['PATCH', 'company/trade/purchase/1/cancel'],
            ['PATCH', 'company/trade/purchase/1/remove-products'],
        ]);
        expect([...vi.mocked(sendRequest).mock.calls[2]![2]]).toEqual([['product_ids.0', '5']]);
    });

    it('hides the actions of a completed purchase', async () => {
        vi.mocked(get).mockResolvedValue({ ...purchase, status: 'completed', batch_id: 4 });

        await renderServer(
            <UserProvider user={createUser(permissions)}>
                <PurchaseShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByText('4')).toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Добавить товары' })).not.toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Завершить оприходование' })).not.toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Отменить оприходование' })).not.toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Изменить' })).not.toBeInTheDocument();
        expect(screen.queryByTitle('Убрать')).not.toBeInTheDocument();
        expect(screen.getByTitle('Открыть')).toBeInTheDocument();
    });
});
