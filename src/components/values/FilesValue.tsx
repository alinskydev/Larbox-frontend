import type { ReactNode } from 'react';
import FileValue from '@/components/values/FileValue';
import type { ValueProps } from '@/lib/types/props';

export default function FilesValue({ value }: ValueProps<string[]>): ReactNode {
    if (!value?.length) return null;

    return value.map((file, index) => (
        <div key={file}>
            <FileValue value={file} number={index + 1} />
        </div>
    ));
}
