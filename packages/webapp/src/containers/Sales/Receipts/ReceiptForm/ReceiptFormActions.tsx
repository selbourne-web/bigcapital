import { x } from '@xstyled/emotion';
import { useFormikContext } from 'formik';
import React from 'react';
import { composeEntriesOnEditInclusiveTax } from './utils';
import type { ReceiptFormValues } from './utils';
import { FFormGroup, FSelect } from '@/components';
import { Features } from '@/constants';
import { EntriesActionsBar } from '@/containers/Entries/EntriesActionBar';
import { InclusiveButtonOptions } from '@/containers/Sales/Invoices/InvoiceForm/constants';
import { useFeatureCan } from '@/hooks/state';
import { TaxType } from '@/interfaces/TaxRates';

/**
 * Receipt form actions: the tax inclusive/exclusive switch.
 * Rendered only when the sales tax feature is enabled.
 */
export function ReceiptFormActions() {
  const { featureCan } = useFeatureCan();
  const { values, setFieldValue } = useFormikContext<ReceiptFormValues>();

  if (!featureCan(Features.SalesTax)) {
    return null;
  }
  const handleItemSelect = (item: { key: TaxType }) => {
    setFieldValue('inclusiveExclusiveTax', item.key);
    setFieldValue(
      'entries',
      composeEntriesOnEditInclusiveTax(item.key, values.entries),
    );
  };

  return (
    <x.div p="18px 32px 0">
      <EntriesActionsBar>
        <FFormGroup
          name={'inclusiveExclusiveTax'}
          label={'Amounts are'}
          inline={true}
          style={{ marginLeft: 'auto' }}
        >
          <FSelect
            name={'inclusiveExclusiveTax'}
            items={InclusiveButtonOptions}
            textAccessor={'label'}
            labelAccessor={() => ''}
            valueAccessor={'key'}
            popoverProps={{ minimal: true, usePortal: true, inline: false }}
            buttonProps={{ small: true }}
            onItemSelect={handleItemSelect}
            filterable={false}
          />
        </FFormGroup>
      </EntriesActionsBar>
    </x.div>
  );
}
