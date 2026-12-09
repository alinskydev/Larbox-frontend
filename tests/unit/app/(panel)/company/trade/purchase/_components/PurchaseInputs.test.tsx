import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import PurchaseInputs from '@/app/(panel)/company/trade/purchase/_components/PurchaseInputs';
import FormScope from '@/components/form/FormScope';
import { searchRecords } from '@/lib/utils/actions';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

describe('PurchaseInputs', () => {
    it('fills the stock from the relation without requests', () => {
        render(
            <FormScope record={{ stock_id: 1, stock: { id: 1, name: 'Main' } }}>
                <PurchaseInputs />
            </FormScope>,
        );

        expect(screen.getByLabelText('stock_id')).toHaveAttribute('placeholder', 'Main');
        expect(searchRecords).not.toHaveBeenCalled();
    });
});
