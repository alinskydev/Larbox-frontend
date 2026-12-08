import type { ReactNode } from 'react';
import FileValue from '@/components/values/FileValue';
import type { ValueProps } from '@/types/props';

export default function FilesValue({ value }: ValueProps<string[]>): ReactNode {
    return value?.map((file) => (
        <div key={file}>
            <FileValue value={file} />
        </div>
    ));
}
