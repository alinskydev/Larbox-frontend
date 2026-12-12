'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type InputProps } from '@/components/inputs/particles/InputWrapper';
import { useLocale } from '@/components/providers/LocaleProvider';

const blocks: Record<string, string> = {
    'div': 'Обычный текст',
    'h2': 'Заголовок',
    'h3': 'Подзаголовок',
    'blockquote': 'Цитата',
};

const tools: { command: string; icon: string; title: string; question?: string }[] = [
    { command: 'undo', icon: '↶', title: 'Отменить' },
    { command: 'redo', icon: '↷', title: 'Повторить' },
    { command: 'bold', icon: 'B', title: 'Жирный' },
    { command: 'italic', icon: 'I', title: 'Курсив' },
    { command: 'underline', icon: 'U', title: 'Подчёркнутый' },
    { command: 'strikeThrough', icon: 'S', title: 'Зачёркнутый' },
    { command: 'superscript', icon: 'x²', title: 'Верхний индекс' },
    { command: 'subscript', icon: 'x₂', title: 'Нижний индекс' },
    { command: 'justifyLeft', icon: '⇤', title: 'По левому краю' },
    { command: 'justifyCenter', icon: '↔', title: 'По центру' },
    { command: 'justifyRight', icon: '⇥', title: 'По правому краю' },
    { command: 'insertUnorderedList', icon: '•', title: 'Маркированный список' },
    { command: 'insertOrderedList', icon: '1.', title: 'Нумерованный список' },
    { command: 'outdent', icon: '«', title: 'Уменьшить отступ' },
    { command: 'indent', icon: '»', title: 'Увеличить отступ' },
    { command: 'createLink', icon: '🔗', title: 'Ссылка', question: 'Адрес ссылки' },
    { command: 'insertImage', icon: '🖼', title: 'Изображение', question: 'Адрес изображения' },
    { command: 'removeFormat', icon: '⌫', title: 'Очистить форматирование' },
];

const colors: { command: string; title: string; value: string }[] = [
    { command: 'foreColor', title: 'Цвет текста', value: '#000000' },
    { command: 'hiliteColor', title: 'Цвет фона', value: '#ffffff' },
];

const frameHtml = `
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src * data:; media-src *; style-src 'unsafe-inline'; form-action 'none'">
    <style>body { margin: 12px; font: 14px sans-serif; } img { max-width: 100%; }</style>
`;

export default function TextEditorInput({ name, label, hint, className = '' }: InputProps): ReactNode {
    const toolClass = 'min-w-8 rounded px-2 py-1 enabled:hover:bg-gray-200 disabled:opacity-60';
    const { __ } = useLocale();
    const input = useInput<string>(name);
    const [isSource, setIsSource] = useState(false);
    const frame = useRef<HTMLIFrameElement>(null);
    const source = useRef<HTMLTextAreaElement>(null);

    useEffect(show, []);

    function show(): void {
        const page = frame.current?.contentDocument;

        if (!page?.body || !source.current) return;

        page.body.innerHTML = source.current.value;
        page.body.contentEditable = String(!source.current.matches(':disabled'));
        page.body.oninput = save;
    }

    function save(): void {
        const body = frame.current?.contentDocument?.body;

        if (!body || !source.current) return;

        const isEmpty = !body.innerText.trim() && !body.querySelector('img, table, video, audio');
        source.current.value = isEmpty ? '' : body.innerHTML;
    }

    function run(command: string, value?: string): void {
        frame.current?.contentWindow?.focus();
        frame.current?.contentDocument?.execCommand(command, false, value);
        save();
    }

    function ask(command: string, question: string): void {
        const value = prompt(__(question), 'https://');

        if (value) run(command, value);
    }

    function toggleSource(): void {
        if (isSource) show();
        setIsSource(!isSource);
    }

    return (
        <InputWrapper name={name} label={label} hint={hint} className={`col-span-full ${className}`}>
            <div className="w-full overflow-hidden rounded-lg border border-gray-300 bg-white shadow-xs">
                <div className="flex flex-wrap items-center gap-0.5 border-b border-gray-200 bg-gray-50 p-1">
                    {!isSource && (
                        <>
                            <select
                                value=""
                                title={__('Стиль')}
                                className="w-auto px-2 py-1"
                                onChange={(event) => run('formatBlock', event.target.value)}
                            >
                                <option value="">{__('Стиль')}</option>
                                {Object.entries(blocks).map(([tag, text]) => (
                                    <option key={tag} value={tag}>
                                        {__(text)}
                                    </option>
                                ))}
                            </select>

                            {tools.map(({ command, icon, title, question }) => (
                                <button
                                    key={command}
                                    type="button"
                                    title={__(title)}
                                    className={toolClass}
                                    onMouseDown={(event) => event.preventDefault()}
                                    onClick={() => (question ? ask(command, question) : run(command))}
                                >
                                    {icon}
                                </button>
                            ))}

                            {colors.map(({ command, title, value }) => (
                                <input
                                    key={command}
                                    type="color"
                                    title={__(title)}
                                    defaultValue={value}
                                    className="h-8 w-9 p-1"
                                    onChange={(event) => run(command, event.target.value)}
                                />
                            ))}
                        </>
                    )}

                    <button type="button" title={__('Исходный код')} className={toolClass} onClick={toggleSource}>
                        {isSource ? __('Вернуться в редактор') : '</>'}
                    </button>
                </div>

                <iframe
                    ref={frame}
                    title={__(label ?? input.label)}
                    srcDoc={frameHtml}
                    sandbox="allow-same-origin"
                    hidden={isSource}
                    className="h-80 w-full"
                    onLoad={show}
                />
                <textarea
                    ref={source}
                    id={input.name}
                    name={input.name}
                    defaultValue={input.value ?? ''}
                    hidden={!isSource}
                    className="block h-80 rounded-none border-0 font-mono text-xs"
                />
            </div>
        </InputWrapper>
    );
}
