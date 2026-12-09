import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ForbiddenPage from '@/app/(panel)/common/forbidden/page';
import { renderServer } from '@/tests/unit/server';

describe('Forbidden page', () => {
    it('tells that there is no access', async () => {
        await renderServer(<ForbiddenPage />);

        expect(screen.getByRole('heading', { name: 'Нет доступа к разделу' })).toBeInTheDocument();
    });
});
