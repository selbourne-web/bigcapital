import { useFormikContext } from 'formik';
import React from 'react';
import styled from 'styled-components';
import { AdjustmentTotalLine } from '../../Invoices/InvoiceForm/AdjustmentTotalLine';
import { DiscountTotalLine } from '../../Invoices/InvoiceForm/DiscountTotalLine';
import {
  useReceiptAdjustmentFormatted,
  useReceiptAggregatedTaxRates,
  useReceiptDiscountAmountFormatted,
  useReceiptDueAmountFormatted,
  useReceiptPaidAmountFormatted,
  useReceiptSubtotalFormatted,
  useReceiptTotalFormatted,
} from './utils';
import type { ReceiptFormValues } from './utils';
import {
  T,
  TotalLines,
  TotalLine,
  TotalLineBorderStyle,
  TotalLineTextStyle,
} from '@/components';
import { Features } from '@/constants';
import { useFeatureCan } from '@/hooks/state';
import { TaxType } from '@/interfaces/TaxRates';

export function ReceiptFormFooterRight() {
  const {
    values: { currencyCode, inclusiveExclusiveTax },
  } = useFormikContext<ReceiptFormValues>();

  const { featureCan } = useFeatureCan();
  const isSalesTaxFeatureCan = featureCan(Features.SalesTax);
  const taxEntries = useReceiptAggregatedTaxRates();

  const paidAmountFormatted = useReceiptPaidAmountFormatted();
  const dueAmountFormatted = useReceiptDueAmountFormatted();

  const subtotalFormatted = useReceiptSubtotalFormatted();
  const totalFormatted = useReceiptTotalFormatted();

  const discountAmount = useReceiptDiscountAmountFormatted();
  const adjustmentAmount = useReceiptAdjustmentFormatted();

  return (
    <ReceiptTotalLines labelColWidth={'180px'} amountColWidth={'180px'}>
      <TotalLine
        title={
          isSalesTaxFeatureCan &&
          inclusiveExclusiveTax === TaxType.Inclusive ? (
            'Subtotal (Tax Inclusive)'
          ) : (
            <T id={'receipt_form.label.subtotal'} />
          )
        }
        value={subtotalFormatted}
      />
      <DiscountTotalLine
        currencyCode={currencyCode}
        discountAmount={discountAmount}
      />
      <AdjustmentTotalLine adjustmentAmount={adjustmentAmount} />
      {isSalesTaxFeatureCan &&
        taxEntries.map((tax, index) => (
          <TotalLine
            key={index}
            title={tax.label}
            value={tax.taxAmountFormatted}
            borderStyle={TotalLineBorderStyle.None}
          />
        ))}
      <TotalLine
        title={<T id={'receipt_form.label.total'} />}
        value={totalFormatted}
        borderStyle={TotalLineBorderStyle.SingleDark}
        textStyle={TotalLineTextStyle.Bold}
      />
      <TotalLine
        title={<T id={'receipt_form.label.payment_amount'} />}
        value={paidAmountFormatted}
        borderStyle={TotalLineBorderStyle.None}
      />
      <TotalLine
        title={<T id={'receipt_form.label.due_amount'} />}
        value={dueAmountFormatted}
        textStyle={TotalLineTextStyle.Bold}
      />
    </ReceiptTotalLines>
  );
}

const ReceiptTotalLines = styled(TotalLines)`
  --x-color-text: #555;

  .bp4-dark & {
    --x-color-text: var(--color-light-gray4);
  }
  width: 100%;
  color: var(--x-color-text);
`;
