'use client';

import { type ChangeEvent, type ReactNode, useEffect, useState } from 'react';
import Button from '@/components/elements/Button';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type InputProps } from '@/components/inputs/particles/InputWrapper';
import { useLocale } from '@/components/providers/LocaleProvider';
import FileValue from '@/components/values/FileValue';
import type { Image } from '@/lib/types/image';
import { dataGetText, toArray } from '@/lib/utils/data';

export interface FileInputProps extends InputProps {
    accept?: string;
    previewName?: string;
    previewPath?: string;
    isRemovable?: boolean;
}

interface Props extends FileInputProps {
    isMultiple?: boolean;
    isImage?: boolean;
}

export default function FileInput({
    name,
    label,
    hint,
    className,
    accept,
    previewName = name,
    previewPath = 'scaleDown_100.webp',
    isRemovable = true,
    isMultiple = false,
    isImage = false,
}: Props): ReactNode {
    const rowClass = 'flex w-full items-center gap-3';
    const imageClass = 'size-20 rounded-lg border border-gray-200 bg-white object-contain';
    const { __ } = useLocale();
    const input = useInput<unknown>(name);
    const preview = useInput<Image | string | (Image | string)[]>(previewName);
    const [oldFiles, setOldFiles] = useState(toArray(preview.value).map((file, key) => ({ key, file })));
    const [newFiles, setNewFiles] = useState<{ name: string; url: string }[]>([]);

    const inputName = isMultiple ? `${input.name}[]` : input.name;
    const oldKeys = oldFiles.map(({ key }) => key);
    const isReplaced = !isMultiple && newFiles.length > 0;

    useEffect(() => {
        return () => newFiles.forEach(({ url }) => URL.revokeObjectURL(url));
    }, [newFiles]);

    function change({ target }: ChangeEvent<HTMLInputElement>): void {
        const files = Array.from(target.files ?? []);

        setNewFiles(files.map((file) => ({ name: file.name, url: URL.createObjectURL(file) })));
    }

    function remove(key: number): void {
        setOldFiles(oldFiles.filter((oldFile) => oldFile.key !== key));
    }

    return (
        <InputWrapper name={name} label={label} hint={hint} className={className}>
            <input
                id={input.name}
                name={inputName}
                type="file"
                accept={accept}
                multiple={isMultiple}
                className="file:mr-3 file:font-medium file:text-teal-700"
                onChange={change}
            />
            <input type="hidden" name={`${input.name}_old_keys`} value={JSON.stringify(oldKeys)} />

            {!isReplaced &&
                oldFiles.map(({ key, file }) => (
                    <div key={key} className={rowClass}>
                        {typeof file === 'string' ? (
                            <FileValue value={file} number={isMultiple ? key + 1 : undefined} />
                        ) : (
                            <a href={file.original.raw} target="_blank">
                                <img src={dataGetText(file, previewPath)} alt="" className={imageClass} />
                            </a>
                        )}
                        {isRemovable && (
                            <Button type="button" onClick={() => remove(key)}>
                                {__('Убрать')}
                            </Button>
                        )}
                    </div>
                ))}

            {newFiles.map((file) => (
                <div key={file.url} className={rowClass}>
                    {isImage && <img src={file.url} alt="" className={imageClass} />}
                    <span className="wrap-anywhere text-gray-600">{file.name}</span>
                </div>
            ))}
        </InputWrapper>
    );
}
