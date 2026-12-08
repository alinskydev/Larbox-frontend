'use client';

import { useState } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type InputProps } from '@/components/inputs/InputWrapper';
import Button from '@/components/layout/Button';
import { useLocale } from '@/components/layout/LocaleProvider';
import FileValue from '@/components/values/FileValue';
import ImageValue from '@/components/values/ImageValue';
import type { Image } from '@/types/image';
import { toArray } from '@/utils/data';

export interface UploadInputProps extends InputProps {
    accept?: string;
}

interface Props extends UploadInputProps {
    isImage?: boolean;
    isMultiple?: boolean;
}

export default function UploadInput({ name, label, accept, isImage = false, isMultiple = false }: Props) {
    const { __ } = useLocale();
    const input = useInput<Image | string | (Image | string)[]>(name);

    const inputName = isMultiple ? `${input.name}[]` : input.name;
    const files = toArray(input.value);
    const [oldKeys, setOldKeys] = useState([...files.keys()]);

    function remove(key: number): void {
        setOldKeys(oldKeys.filter((oldKey) => oldKey !== key));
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
            <input name={`${input.name}_old_keys`} type="hidden" value={JSON.stringify(oldKeys)} />

            {oldKeys.map((key) => (
                <div key={key} className="flex w-full items-center gap-3">
                    {isImage ? <ImageValue value={files[key] as Image} /> : <FileValue value={files[key] as string} />}
                    <Button type="button" onClick={() => remove(key)}>
                        {__('Убрать')}
                    </Button>
                </div>
            ))}
        </InputWrapper>
    );
}
