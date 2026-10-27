import { ExpensesImportable } from './ExpensesImportable';

describe('ExpensesImportable.transform', () => {
  const importable = new ExpensesImportable({} as any);
  const context = (params: Record<string, any>) =>
    ({ rowIndex: 0, import: { paramsParsed: params } }) as any;

  it('fills the payment account from the import params and publishes by default', () => {
    const dto = importable.transform(
      { referenceNo: '1', publish: null },
      context({ paymentAccountId: 7 }),
    );
    expect(dto.paymentAccountId).toBe(7);
    expect(dto.publish).toBe(true);
  });

  it('keeps values the sheet provides', () => {
    const dto = importable.transform(
      { paymentAccountId: 3, publish: false },
      context({ paymentAccountId: 7 }),
    );
    expect(dto.paymentAccountId).toBe(3);
    expect(dto.publish).toBe(false);
  });

  it('leaves the payment account empty without params', () => {
    const dto = importable.transform({}, context({}));
    expect(dto.paymentAccountId).toBeUndefined();
  });
});
