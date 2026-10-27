import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { events } from '@/common/events/events';
import {
  ISaleReceiptCreatingPayload,
  ISaleReceiptEditingPayload,
} from '@/modules/SaleReceipts/types/SaleReceipts.types';
import { CommandTaxRatesValidators } from '../commands/CommandTaxRatesValidator.service';

@Injectable()
export class SaleReceiptTaxRateValidateSubscriber {
  constructor(
    private readonly taxRateDTOValidator: CommandTaxRatesValidators,
  ) {}

  /**
   * Validates the receipt entries tax code and tax rate id existence when creating.
   * @param {ISaleReceiptCreatingPayload} payload -
   */
  @OnEvent(events.saleReceipt.onCreating)
  async validateEntriesTaxRatesOnCreating({
    saleReceiptDTO,
  }: ISaleReceiptCreatingPayload) {
    await this.taxRateDTOValidator.validateItemEntriesTaxCode(
      saleReceiptDTO.entries,
    );
    await this.taxRateDTOValidator.validateItemEntriesTaxCodeId(
      saleReceiptDTO.entries,
    );
  }

  /**
   * Validates the receipt entries tax code and tax rate id existence when editing.
   * @param {ISaleReceiptEditingPayload} payload -
   */
  @OnEvent(events.saleReceipt.onEditing)
  async validateEntriesTaxRatesOnEditing({
    saleReceiptDTO,
  }: ISaleReceiptEditingPayload) {
    await this.taxRateDTOValidator.validateItemEntriesTaxCode(
      saleReceiptDTO.entries,
    );
    await this.taxRateDTOValidator.validateItemEntriesTaxCodeId(
      saleReceiptDTO.entries,
    );
  }
}
