import type { ReactNode } from 'react';
import SeoMetaInput from '@/app/(panel)/company/product/_components/SeoMetaInput';
import OptionsInput from '@/app/(panel)/company/product/product/_components/OptionsInput';
import FormSection from '@/components/form/FormSection';
import ImagesInput from '@/components/inputs/ImagesInput';
import LocalizedInput from '@/components/inputs/LocalizedInput';
import RecordInput from '@/components/inputs/RecordInput';
import TextEditorInput from '@/components/inputs/TextEditorInput';
import TextInput from '@/components/inputs/TextInput';

export default function ProductInputs({ isParentDisabled = false }: { isParentDisabled?: boolean }): ReactNode {
    return (
        <>
            <FormSection title="Основное">
                <RecordInput
                    name="parent_id"
                    url="common/record/product"
                    urlField="value"
                    relation="parent"
                    relationField="full_name"
                    params={{ 'filter.parent_id': 'none' }}
                    hint="Заполните, если товар является вариацией другого товара"
                    isDisabled={isParentDisabled}
                />
                <TextInput name="name" />
                <RecordInput
                    name="category_id"
                    url="common/record/product_category_list"
                    urlField="value"
                    relation="category"
                    relationField="full_localized_name"
                />
                <RecordInput
                    name="brand_id"
                    url="common/record/product_brand"
                    urlField="value"
                    relation="brand"
                    relationField="name"
                />
                <TextInput name="barcode" inputMode="numeric" />
                <LocalizedInput>
                    <TextEditorInput name="description" />
                </LocalizedInput>
            </FormSection>

            <FormSection title="Изображения">
                <ImagesInput name="image_list" previewName="image_list_thumbs" previewPath="scaleDown_100.raw" />
            </FormSection>

            <FormSection title="Опции">
                <OptionsInput />
            </FormSection>

            <FormSection title="SEO">
                <SeoMetaInput />
            </FormSection>
        </>
    );
}
