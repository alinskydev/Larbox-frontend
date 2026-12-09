import { render, type RenderResult } from '@testing-library/react';
import { cloneElement, isValidElement, type ReactNode } from 'react';

export async function renderServer(node: ReactNode): Promise<RenderResult> {
    return render(await resolve(node));
}

async function resolve(node: ReactNode): Promise<ReactNode> {
    if (Array.isArray(node)) return Promise.all(node.map(resolve));
    if (!isValidElement<{ children?: ReactNode }>(node)) return node;

    const { type, props } = node;

    if (Object.prototype.toString.call(type) === '[object AsyncFunction]') {
        return resolve(await (type as (props: object) => Promise<ReactNode>)(props));
    }

    if (props.children === undefined) return node;

    const children = await resolve(props.children);

    return Array.isArray(children)
        ? cloneElement(node, undefined, ...children)
        : cloneElement(node, undefined, children);
}
