import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TagsInput from '@/components/inputs/TagsInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';

describe('ResourceFilters', () => {
    it('fills the filters from the URL params', () => {
        render(
            <ResourceFilters params={{ 'filter.name': 'Larbox', 'filter.tags[]': ['sale', 'new'] }}>
                <TextInput name="filter.name" />
                <TagsInput name="filter.tags" />
            </ResourceFilters>,
        );

        expect(screen.getByLabelText('name')).toHaveValue('Larbox');
        expect(screen.getByRole('button', { name: 'sale ×' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'new ×' })).toBeInTheDocument();
    });
});
