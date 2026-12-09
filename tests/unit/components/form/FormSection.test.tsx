import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FormSection from '@/components/form/FormSection';

describe('FormSection', () => {
    it('shows the title, the hint and the children', async () => {
        render(await FormSection({ title: 'Основное', hint: 'Данные компании', children: <p>Fields</p> }));

        expect(screen.getByRole('heading', { name: 'Основное' })).toBeInTheDocument();
        expect(screen.getByText('Данные компании')).toBeInTheDocument();
        expect(screen.getByText('Fields')).toBeInTheDocument();
    });
});
