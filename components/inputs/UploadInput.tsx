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

export interface UploadInputProps extends InputProps {
    accept?: string;
}

interface Props extends UploadInputProps {
    isMultiple?: boolean;
}

function UploadedFile({ file }: { file: Image | string | undefined }): ReactNode {
    return typeof file === 'string' ? <FileValue value={file} /> : <ImageValue value={file} />;
}

export default function UploadInput({ name, label, accept, isMultiple = false }: Props): ReactNode {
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
                    <UploadedFile file={files[key]} />
                    <Button type="button" onClick={() => remove(key)}>
                        {__('Убрать')}
                    </Button>
                </div>
            ))}
        </InputWrapper>
    );
}
