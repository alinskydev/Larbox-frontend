import type { ReactNode } from 'react';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import ImageInput from '@/components/inputs/ImageInput';
import TextInput from '@/components/inputs/TextInput';
import type { Settings } from '@/lib/models/system';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function SettingUpdatePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/system/setting';
    const settings = await get<Settings>(url);

    return (
        <>
            <PageHeader title={__('Настройки')} />

            <Form
                key={JSON.stringify(settings)}
                action={sendRequest.bind(null, 'PUT', url)}
                redirectUrl={`/${url}`}
                record={settings}
            >
                <FormSection title="Основное">
                    <TextInput name="project_name" />
                    <TextInput name="admin_email" inputMode="email" />
                    <ImageInput name="logo" isRemovable={false} />
                    <ImageInput name="favicon" isRemovable={false} />
                </FormSection>

                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </>
    );
}
