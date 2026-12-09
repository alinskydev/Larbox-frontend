import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import FileInput from '@/components/inputs/FileInput';
import ResourceDownloadButton from '@/components/resource/buttons/ResourceDownloadButton';
import { sendRequest } from '@/lib/utils/actions';
import { getTranslator } from '@/lib/utils/locale';

export default async function ProductExcelImportPage(): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/product/product';

    return (
        <Can permission={`${url}/excel-import/process`} redirectUrl="/common/forbidden">
            <PageHeader title={__('Импорт товаров из Excel')} backUrl={`/${url}`}>
                <Can permission={`${url}/excel-import/example`}>
                    <ResourceDownloadButton url={`${url}/excel-import/example`}>
                        {__('Скачать пример')}
                    </ResourceDownloadButton>
                </Can>
            </PageHeader>

            <Form
                action={sendRequest.bind(null, 'POST', `${url}/excel-import/process`)}
                redirectUrl={`/${url}`}
                successText="Импорт запущен, по его завершении придёт уведомление"
            >
                <FormSection title="Файл">
                    <FileInput name="file" accept=".xlsx" />
                </FormSection>

                <SubmitButton>{__('Импортировать')}</SubmitButton>
            </Form>
        </Can>
    );
}
