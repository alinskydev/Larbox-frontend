'use client';

import type { ReactNode } from 'react';
import { useFormStatus } from 'react-dom';
import Button from '@/components/elements/Button';

export default function SubmitButton({ children }: { children: ReactNode }): ReactNode {
    const { pending } = useFormStatus();

    return (
        <Button color="primary" disabled={pending} className="w-full @md:w-auto">
            {children}
        </Button>
    );
}
