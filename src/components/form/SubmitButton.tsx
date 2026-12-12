'use client';

import type { ReactNode } from 'react';
import Button from '@/components/elements/Button';
import { useIsPending } from '@/components/form/FormScope';

export default function SubmitButton({ children }: { children: ReactNode }): ReactNode {
    const isPending = useIsPending();

    return (
        <Button type="submit" color="primary" disabled={isPending} className="w-full @md:w-auto">
            {children}
        </Button>
    );
}
