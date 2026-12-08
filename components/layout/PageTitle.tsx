import { appName } from '@/config/app';

export default function PageTitle({ children }: { children: string }) {
    return (
        <>
            <title>{`${children} | ${appName}`}</title>
            <h1 className="min-w-48 flex-1 text-2xl font-semibold wrap-anywhere">{children}</h1>
        </>
    );
}
