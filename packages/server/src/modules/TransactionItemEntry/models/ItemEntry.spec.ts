import { ItemEntry } from './ItemEntry';

// `amount` is derived from quantity x rate (less discount), so set those.
const entry = (props: Partial<ItemEntry>) =>
  Object.assign(new ItemEntry(), {
    quantity: 1,
    rate: 100,
    discount: 0,
    ...props,
  });

describe('ItemEntry.taxAmount', () => {
  it('is zero (not NaN) for a line without a tax rate', () => {
    expect(entry({ taxRate: undefined }).taxAmount).toBe(0);
  });

  it('computes exclusive tax from the rate', () => {
    expect(entry({ taxRate: 17.5, isInclusiveTax: 0 }).taxAmount).toBeCloseTo(
      17.5,
    );
  });

  it('computes inclusive tax from the rate', () => {
    expect(
      entry({ rate: 117.5, taxRate: 17.5, isInclusiveTax: 1 }).taxAmount,
    ).toBeCloseTo(17.5);
  });
});
