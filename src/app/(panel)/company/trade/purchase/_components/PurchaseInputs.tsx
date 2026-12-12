import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import RecordInput from '@/components/inputs/RecordInput';

export default function PurchaseInputs(): ReactNode {
    return (
        <FormSection title="Основное">
            <RecordInput
                name="stock_id"
                url="common/record/stock"
                urlField="value"
                relation="stock"
                relationField="name"
            />
        </FormSection>
    );
}
