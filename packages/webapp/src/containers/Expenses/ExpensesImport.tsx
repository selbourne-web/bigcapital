// @ts-nocheck
import { useMemo, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { FormGroup, HTMLSelect } from '@blueprintjs/core';
import { ImportView } from '../Import/ImportView';
import { DashboardInsider } from '@/components';
import { useAccounts } from '@/hooks/query';
import { SUPPORTED_EXPENSE_PAYMENT_ACCOUNT_TYPES } from './ExpenseForm/constants';

export function ExpensesImport() {
  const history = useHistory();
  const { data: accounts } = useAccounts();
  const [paymentAccountId, setPaymentAccountId] = useState('');

  const paymentAccounts = useMemo(
    () =>
      (accounts || []).filter((account) =>
        SUPPORTED_EXPENSE_PAYMENT_ACCOUNT_TYPES.includes(account.accountType),
      ),
    [accounts],
  );
  const params = useMemo(
    () =>
      paymentAccountId ? { paymentAccountId: Number(paymentAccountId) } : {},
    [paymentAccountId],
  );

  const handleCancelBtnClick = () => {
    history.push('/expenses');
  };
  const handleImportSuccess = () => {
    history.push('/expenses');
  };

  return (
    <DashboardInsider name={'import-expenses'}>
      <FormGroup
        label="Payment account"
        helperText="Used for every row that has no payment account column, such as a QuickBooks export. Choose it before uploading the file."
        style={{ maxWidth: 520, margin: '16px 24px 0' }}
      >
        <HTMLSelect
          fill
          value={paymentAccountId}
          onChange={(event) => setPaymentAccountId(event.target.value)}
        >
          <option value="">Select a payment account</option>
          {paymentAccounts.map((account) => (
            <option key={account.id} value={account.id}>
              {account.name}
            </option>
          ))}
        </HTMLSelect>
      </FormGroup>
      <ImportView
        resource={'expenses'}
        params={params}
        onCancelClick={handleCancelBtnClick}
        onImportSuccess={handleImportSuccess}
      />
    </DashboardInsider>
  );
}
