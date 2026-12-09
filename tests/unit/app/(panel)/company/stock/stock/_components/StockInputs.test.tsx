import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import StockInputs from '@/app/(panel)/company/stock/stock/_components/StockInputs';
import FormScope from '@/components/form/FormScope';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

describe('StockInputs', () => {
    it('fills the name from the stock', () => {
        render(
            <FormScope record={{ name: 'Main' }}>
                <StockInputs />
            </FormScope>,
        );

        expect(screen.getByLabelText('name')).toHaveValue('Main');
    });
});
