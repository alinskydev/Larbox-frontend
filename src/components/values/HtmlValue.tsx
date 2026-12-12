'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import type { ValueProps } from '@/lib/types/props';

const frameHtml = `
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; form-action 'none'">
    <base target="_blank">
    <style>body { display: flow-root; margin: 0; font: 14px sans-serif; } img { max-width: 100%; }</style>
`;

export default function HtmlValue({ value }: ValueProps<string>): ReactNode {
    const frame = useRef<HTMLIFrameElement>(null);

    useEffect(resize, []);

    function resize(): void {
        const body = frame.current?.contentDocument?.body;

        if (frame.current && body) frame.current.style.height = `${body.offsetHeight}px`;
    }

    if (!value) return null;

    return (
        <iframe
            ref={frame}
            srcDoc={`${frameHtml}${value}`}
            sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            className="w-full min-w-48"
            onLoad={resize}
        />
    );
}
