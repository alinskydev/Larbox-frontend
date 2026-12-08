'use client';

import { type ReactNode, useState } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type InputProps } from '@/components/inputs/InputWrapper';
import Button from '@/components/layout/Button';
import { useLocale } from '@/components/layout/LocaleProvider';
import FileValue from '@/components/values/FileValue';
import ImageValue from '@/components/values/ImageValue';
import type { Image } from '@/types/image';
import { toArray } from '@/utils/data';

export interface FileInputProps extends InputProps {
    accept?: string;
}

interface Props extends FileInputProps {
    isMultiple?: boolean;
}

export default function FileInput({ name, label, accept, isMultiple = false }: Props): ReactNode {
    const { __ } = useLocale();
    const input = useInput<Image | string | (Image | string)[]>(name);
    const [oldFiles, setOldFiles] = useState(toArray(input.value).map((file, key) => ({ key, file })));

    const inputName = isMultiple ? `${input.name}[]` : input.name;
    const oldKeys = oldFiles.map(({ key }) => key);

    function remove(key: number): void {
        setOldFiles(oldFiles.filter((oldFile) => oldFile.key !== key));
    }

    return (
        <InputWrapper name={name} label={label}>
            <input
                id={input.name}
                name={inputName}
                type="file"
                accept={accept}
                multiple={isMultiple}
                className="file:mr-3 file:font-medium file:text-teal-700"
            />
            <input type="hidden" name={`${input.name}_old_keys`} value={JSON.stringify(oldKeys)} />

            {oldFiles.map(({ key, file }) => (
                <div key={key} className="flex w-full items-center gap-3">
                    {typeof file === 'string' ? <FileValue value={file} /> : <ImageValue value={file} />}
                    <Button type="button" onClick={() => remove(key)}>
                        {__('Убрать')}
                    </Button>
                </div>
            ))}
        </InputWrapper>
    );
}
