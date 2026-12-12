import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LocaleProvider, { useLocale } from '@/components/providers/LocaleProvider';

function Text({ text }: { text: string }): string {
    const { __ } = useLocale();

    return __(text, { time: 5 });
}

describe('LocaleProvider', () => {
    it('translates the text and replaces the placeholders', () => {
        render(
            <LocaleProvider locale="en" translations={{ 'Повторите попытку :time': 'Try again :time' }} enums={{}}>
                <Text text="Повторите попытку :time" />
            </LocaleProvider>,
        );

        expect(screen.getByText('Try again 5')).toBeInTheDocument();
    });

    it('keeps the text without the translation', () => {
        render(
            <LocaleProvider locale="en" translations={{}} enums={{}}>
                <Text text="Компании" />
            </LocaleProvider>,
        );

        expect(screen.getByText('Компании')).toBeInTheDocument();
    });

    it('replaces the placeholders without the provider', () => {
        render(<Text text="Повторите попытку :time" />);

        expect(screen.getByText('Повторите попытку 5')).toBeInTheDocument();
    });
});
