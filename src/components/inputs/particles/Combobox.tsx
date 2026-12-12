'use client';

import { type KeyboardEvent, type ReactNode, type UIEvent, useRef, useState } from 'react';
import { useInput } from '@/components/form/FormScope';
import Chip from '@/components/inputs/particles/Chip';
import InputWrapper, { type InputProps } from '@/components/inputs/particles/InputWrapper';
import { useLocale } from '@/components/providers/LocaleProvider';
import type { SelectOption } from '@/lib/types/option';

export interface ComboboxProps extends InputProps {
    isMultiple?: boolean;
    isDisabled?: boolean;
    'data-skip-empty'?: boolean;
}

interface Props extends ComboboxProps {
    selected: SelectOption[];
    delay?: number;
    load: (search: string, page: number) => Promise<SelectOption[]>;
    onChange: (selected: SelectOption[]) => void;
}

export default function Combobox({
    name,
    label,
    hint,
    className,
    selected,
    isMultiple = false,
    isDisabled = false,
    delay = 0,
    load,
    onChange,
    ...attributes
}: Props): ReactNode {
    const steps: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 };
    const { __ } = useLocale();
    const input = useInput<unknown>(name);
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(false);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [options, setOptions] = useState<SelectOption[]>([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const lastRequest = useRef(0);

    const listId = `${input.name}_options`;
    const selectedText = isMultiple ? '' : selected[0]?.name;

    async function find(search: string, page: number): Promise<void> {
        const request = ++lastRequest.current;

        setIsLoading(true);
        setError('');
        setSearch(search);
        setPage(page);

        if (search) await new Promise((resolve) => setTimeout(resolve, delay));
        if (request !== lastRequest.current) return;

        const found = await load(search, page).catch((error: Error) => error);
        if (request !== lastRequest.current) return;

        setIsLoading(false);

        if (found instanceof Error) {
            setError(found.message);
            setHasMore(false);
            return;
        }

        setOptions((options) => [...options, ...found]);
        setHasMore(found.length > 0);
    }

    function open(search: string): void {
        setIsOpen(true);
        setOptions([]);
        setActiveIndex(0);
        find(search, 1);
    }

    function close(): void {
        setIsOpen(false);
        setSearch('');
    }

    function scroll({ currentTarget: list }: UIEvent<HTMLUListElement>): void {
        const isBottom = list.scrollTop + list.clientHeight > list.scrollHeight - 40;

        if (isBottom && hasMore && !isLoading) find(search, page + 1);
    }

    function isSelected(option: SelectOption): boolean {
        return selected.some(({ id }) => id === option.id);
    }

    function remove(option: SelectOption): void {
        onChange(selected.filter(({ id }) => id !== option.id));
    }

    function choose(option: SelectOption): void {
        if (!isMultiple) {
            onChange([option]);
            close();
            return;
        }

        if (isSelected(option)) {
            remove(option);
            return;
        }

        onChange([...selected, option]);
    }

    function move(step: number): void {
        const index = activeIndex + step;

        if (!options[index]) return;

        setActiveIndex(index);
        document.getElementById(`${listId}_${index}`)?.scrollIntoView({ block: 'nearest' });
    }

    function press(event: KeyboardEvent<HTMLInputElement>): void {
        const step = steps[event.key];
        const option = options[activeIndex];

        if (step) event.preventDefault();

        if (!isOpen) {
            if (step) open('');
            return;
        }

        if (step) move(step);
        if (event.key === 'Escape') close();

        if (event.key === 'Enter') {
            event.preventDefault();
            if (option) choose(option);
        }
    }

    return (
        <InputWrapper name={name} label={label} hint={hint} className={className}>
            <div className="relative w-full">
                <input
                    id={input.name}
                    role="combobox"
                    aria-controls={listId}
                    aria-expanded={isOpen}
                    aria-activedescendant={isOpen ? `${listId}_${activeIndex}` : undefined}
                    value={search}
                    placeholder={selectedText || __('Начните вводить название')}
                    autoComplete="off"
                    disabled={isDisabled}
                    className={selectedText && 'pr-9 placeholder:text-gray-900 disabled:placeholder:text-gray-600'}
                    onClick={() => !isOpen && open('')}
                    onChange={(event) => open(event.target.value)}
                    onKeyDown={press}
                    onBlur={close}
                />

                {!isMultiple && (
                    <input
                        type="hidden"
                        name={input.name}
                        value={selected[0]?.id ?? ''}
                        disabled={isDisabled}
                        {...attributes}
                    />
                )}

                {selectedText && !isDisabled && (
                    <button
                        type="button"
                        title={__('Убрать')}
                        className="absolute inset-y-0 right-0 px-3 text-gray-600 hover:text-gray-900"
                        onClick={() => onChange([])}
                    >
                        ×
                    </button>
                )}

                {isOpen && (
                    <ul
                        id={listId}
                        role="listbox"
                        aria-labelledby={`${input.name}_label`}
                        className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg"
                        onMouseDown={(event) => event.preventDefault()}
                        onScroll={scroll}
                    >
                        {options.map((option, index) => (
                            <li
                                key={option.id}
                                id={`${listId}_${index}`}
                                role="option"
                                aria-selected={isSelected(option)}
                                className={`cursor-pointer px-3 py-2 aria-selected:font-medium aria-selected:text-teal-700 ${index === activeIndex ? 'bg-teal-50' : ''}`}
                                onMouseEnter={() => setActiveIndex(index)}
                                onClick={() => choose(option)}
                            >
                                {option.name}
                            </li>
                        ))}

                        {isLoading && <li className="px-3 py-2 text-gray-600">{__('Загрузка…')}</li>}
                        {error && <li className="px-3 py-2 text-red-700">{__(error)}</li>}
                        {!isLoading && !error && options.length === 0 && (
                            <li className="px-3 py-2 text-gray-600">{__('Ничего не найдено')}</li>
                        )}
                    </ul>
                )}
            </div>

            {isMultiple && (
                <div className="flex w-full flex-wrap gap-1.5 empty:hidden">
                    {selected.map((option) => (
                        <Chip
                            key={option.id}
                            name={`${input.name}[]`}
                            value={option.id}
                            text={option.name}
                            isDisabled={isDisabled}
                            onRemove={() => remove(option)}
                        />
                    ))}
                </div>
            )}
        </InputWrapper>
    );
}
