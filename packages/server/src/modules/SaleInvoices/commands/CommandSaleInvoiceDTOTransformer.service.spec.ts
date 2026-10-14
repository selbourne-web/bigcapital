import { CommandSaleInvoiceDTOTransformer } from './CommandSaleInvoiceDTOTransformer.service';
import { ItemEntry } from '@/modules/TransactionItemEntry/models/ItemEntry';

describe('CommandSaleInvoiceDTOTransformer.getDueBalanceItemEntries', () => {
  const transformer: any = new CommandSaleInvoiceDTOTransformer(
    ...(new Array(8).fill(null) as [any, any, any, any, any, any, any, any]),
  );
  const entry = (props: Record<string, any>) =>
    ItemEntry.fromJson({ itemId: 1, index: 1, ...props } as any);

  it('sums quantity * rate when no line discount is set', () => {
    const entries = [
      entry({ quantity: 2, rate: 100 }),
      entry({ quantity: 1, rate: 50 }),
    ];
    expect(transformer.getDueBalanceItemEntries(entries)).toBe(250);
  });

  it('subtracts the line-item percentage discount, like receipts, estimates and bills', () => {
    const entries = [
      entry({
        quantity: 1,
        rate: 450,
        discount: 10,
        discountType: 'percentage',
      }),
    ];
    expect(transformer.getDueBalanceItemEntries(entries)).toBe(405);
  });
});
