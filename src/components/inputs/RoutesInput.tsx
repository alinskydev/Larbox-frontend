'use client';

import type { ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type InputProps } from '@/components/inputs/particles/InputWrapper';
import type { RouteTree } from '@/lib/models/user';

interface Props extends InputProps {
    routes: RouteTree;
}

export default function RoutesInput({ name, label, hint, className, routes }: Props): ReactNode {
    const input = useInput<string[]>(name);
    const checkedRoutes = input.value ?? [];

    return (
        <InputWrapper name={name} label={label} hint={hint} className={className}>
            <input type="hidden" name={input.name} value="" />

            <div id={input.name} className="grid w-full gap-4">
                {Object.entries(toGroups(routes)).map(([group, actions]) => (
                    <fieldset key={group} className="space-y-2">
                        <legend className="text-gray-600">{group}</legend>
                        <div className="flex flex-wrap gap-x-5 gap-y-2">
                            {Object.entries(actions).map(([action, route]) => (
                                <label key={route} className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        name={`${input.name}[]`}
                                        value={route}
                                        defaultChecked={checkedRoutes.includes(route)}
                                        className="size-4"
                                    />
                                    {action}
                                </label>
                            ))}
                        </div>
                    </fieldset>
                ))}
            </div>
        </InputWrapper>
    );
}

function toGroups(tree: RouteTree, path: string = ''): Record<string, Record<string, string>> {
    const groups: Record<string, Record<string, string>> = {};

    for (const [key, value] of Object.entries(tree)) {
        if (typeof value === 'string') {
            groups[path] = { ...groups[path], [key]: value };
            continue;
        }

        Object.assign(groups, toGroups(value, path ? `${path}.${key}` : key));
    }

    return groups;
}
