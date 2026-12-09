import type { ReactNode } from 'react';
import icon from '@/assets/icon.svg';
import { appName } from '@/lib/config/app';

export default function Logo(): ReactNode {
    return (
        <span className="flex items-center gap-2.5 text-lg font-semibold text-white">
            <img src={icon.src} alt="" className="size-7" />
            {appName}
        </span>
    );
}
