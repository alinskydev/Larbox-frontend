import { redirect } from 'next/navigation';
import { menu } from '@/config/menu';
import { getPermissions } from '@/utils/user';

export default async function HomePage() {
    const can = await getPermissions();
    const url = Object.keys(menu).find((url) => can(`${url}/index`));

    redirect(url ? `/${url}` : '/common/forbidden');
}
