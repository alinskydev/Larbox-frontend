import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from '@/app/(panel)/page';
import { renderServer } from '@tests/unit/server';

describe('Home page', () => {
    it('welcomes the user and points to the menu', async () => {
        await renderServer(<HomePage />);

        expect(screen.getByRole('heading', { name: 'Добро пожаловать' })).toBeInTheDocument();
        expect(screen.getByText('Выберите раздел в меню, чтобы начать работу')).toBeInTheDocument();
    });
});
