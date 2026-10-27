import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { events } from '@/common/events/events';
import {
  ISaleReceiptCreatedPayload,
  ISaleReceiptDeletingPayload,
  ISaleReceiptEditedPayload,
} from '@/modules/SaleReceipts/types/SaleReceipts.types';
import { WriteTaxTransactionsItemEntries } from '../WriteTaxTransactionsItemEntries';

@Injectable()
export class WriteReceiptTaxTransactionsSubscriber {
  constructor(
    private readonly writeTaxTransactions: WriteTaxTransactionsItemEntries,
  ) {}

  /**
   * Writes the receipt tax transactions on receipt created.
   * @param {ISaleReceiptCreatedPayload} payload -
   */
  @OnEvent(events.saleReceipt.onCreated)
  async writeReceiptTaxTransactionsOnCreated({
    saleReceipt,
    trx,
  }: ISaleReceiptCreatedPayload) {
    await this.writeTaxTransactions.writeTaxTransactionsFromItemEntries(
      saleReceipt.entries,
      trx,
    );
  }

  /**
   * Rewrites the receipt tax transactions on receipt edited.
   * @param {ISaleReceiptEditedPayload} payload -
   */
  @OnEvent(events.saleReceipt.onEdited)
  async rewriteReceiptTaxTransactionsOnEdited({
    saleReceipt,
    trx,
  }: ISaleReceiptEditedPayload) {
    await this.writeTaxTransactions.rewriteTaxRateTransactionsFromItemEntries(
      saleReceipt.entries,
      'SaleReceipt',
      saleReceipt.id,
      trx,
    );
  }

  /**
   * Removes the receipt tax transactions on receipt deleting.
   * @param {ISaleReceiptDeletingPayload} payload -
   */
  @OnEvent(events.saleReceipt.onDeleting)
  async removeReceiptTaxTransactionsOnDeleting({
    oldSaleReceipt,
    trx,
  }: ISaleReceiptDeletingPayload) {
    await this.writeTaxTransactions.removeTaxTransactionsFromItemEntries(
      oldSaleReceipt.id,
      'SaleReceipt',
      trx,
    );
  }
}
