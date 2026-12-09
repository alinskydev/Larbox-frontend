import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import RemoveProductButton from '@/app/(panel)/company/trade/purchase/_components/RemoveProductButton';
import ToastProvider from '@/components/providers/ToastProvider';
import { sendRequest } from '@/lib/utils/actions';

describe('RemoveProductButton', () => {
    it('does not send the request when the confirmation is canceled', async () => {
        vi.spyOn(window, 'confirm').mockReturnValue(false);

        render(<RemoveProductButton url="company/trade/purchase/1/remove-products" productId={5} />);

        await userEvent.click(screen.getByTitle('Убрать'));

        expect(window.confirm).toHaveBeenCalledWith('Убрать товар из оприходования?');
        expect(sendRequest).not.toHaveBeenCalled();
    });

    it('sends the product, shows the toast and refreshes the page', async () => {
        vi.spyOn(window, 'confirm').mockReturnValue(true);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        render(
            <ToastProvider>
                <RemoveProductButton url="company/trade/purchase/1/remove-products" productId={5} />
            </ToastProvider>,
        );

        await userEvent.click(screen.getByTitle('Убрать'));

        expect(await screen.findByText('Изменения сохранены')).toBeInTheDocument();
        expect(sendRequest).toHaveBeenCalledWith(
            'PATCH',
            'company/trade/purchase/1/remove-products',
            expect.any(FormData),
            expect.any(String),
        );
        expect(vi.mocked(sendRequest).mock.calls[0]?.[2].get('product_ids.0')).toBe('5');
        expect(useRouter().replace).toHaveBeenCalledWith(window.location.href, { scroll: false });
    });
});
