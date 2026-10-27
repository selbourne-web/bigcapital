import { SaleReceipt } from '../models/SaleReceipt';
import { ItemEntry } from '@/modules/TransactionItemEntry/models/ItemEntry';
import { SaleReceiptGL } from './SaleReceiptGL';

const line = (props: Partial<ItemEntry>) =>
  Object.assign(new ItemEntry(), {
    quantity: 1,
    rate: 100,
    discount: 0,
    itemId: 1,
    item: { sellAccountId: 50 },
    ...props,
  });

const receipt = (props: Partial<SaleReceipt>, entries: ItemEntry[]) =>
  Object.assign(new SaleReceipt(), {
    id: 1,
    exchangeRate: 1,
    discount: 0,
    adjustment: 0,
    depositAccountId: 10,
    entries,
    ...props,
  });

describe('SaleReceipt tax', () => {
  it('adds the exclusive tax on top of the subtotal', () => {
    const r = receipt(
      { amount: 100, taxAmountWithheld: 17.5, isInclusiveTax: false },
      [],
    );
    expect(r.total).toBeCloseTo(117.5);
    expect(r.subtotalExludingTax).toBeCloseTo(100);
  });

  it('does not add the tax again when line amounts are tax inclusive', () => {
    const r = receipt(
      { amount: 117.5, taxAmountWithheld: 17.5, isInclusiveTax: true },
      [],
    );
    expect(r.total).toBeCloseTo(117.5);
    expect(r.subtotalExludingTax).toBeCloseTo(100);
  });

  it('keeps the old total for a receipt without tax', () => {
    const r = receipt({ amount: 100, taxAmountWithheld: null }, []);
    expect(r.total).toBe(100);
  });
});

describe('SaleReceiptGL tax entries', () => {
  const build = (r: SaleReceipt) =>
    new SaleReceiptGL(r)
      .setTaxPayableAccountId(99)
      .setDiscountAccountId(98)
      .setOtherChargesAccountId(97)
      .getIncomeGLEntries();

  it('debits the deposit with the tax-inclusive total and credits tax payable', () => {
    const entries = [line({ taxRate: 17.5, taxRateId: 10, isInclusiveTax: 0 })];
    const gl = build(
      receipt(
        { amount: 100, taxAmountWithheld: 17.5, isInclusiveTax: false },
        entries,
      ),
    );

    const debit = gl.reduce((s, e) => s + (e.debit || 0), 0);
    const credit = gl.reduce((s, e) => s + (e.credit || 0), 0);
    const taxCredit = gl
      .filter((e) => e.accountId === 99)
      .reduce((s, e) => s + e.credit, 0);

    expect(taxCredit).toBeCloseTo(17.5);
    expect(debit).toBeCloseTo(117.5);
    expect(credit).toBeCloseTo(117.5);
  });

  it('posts no tax line for an untaxed receipt', () => {
    const gl = build(receipt({ amount: 100 }, [line({})]));
    expect(gl.filter((e) => e.accountId === 99)).toHaveLength(0);
  });
});
