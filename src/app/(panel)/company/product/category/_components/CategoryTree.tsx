import type { ReactNode } from 'react';
import LinkValue from '@/components/values/LinkValue';
import type { Category } from '@/lib/models/product';

interface Props {
    url: string;
    categories: Category[];
}

export default function CategoryTree({ url, categories }: Props): ReactNode {
    if (categories.length === 0) return null;

    return (
        <ul className="space-y-2 border-l border-gray-200 pl-5 first:border-l-0 first:pl-0">
            {categories.map((category) => (
                <li key={category.id} className="space-y-2">
                    {category.is_deleted ? (
                        <span className="text-gray-600 line-through">{category.localized_name}</span>
                    ) : (
                        <LinkValue value={category.localized_name} href={`/${url}/${category.id}/show`} />
                    )}
                    <CategoryTree url={url} categories={category.children ?? []} />
                </li>
            ))}
        </ul>
    );
}
