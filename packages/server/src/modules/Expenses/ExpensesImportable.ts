import { Knex } from 'knex';
import * as Yup from 'yup';
import { Injectable } from '@nestjs/common';
import { ImportableContext } from '../Import/interfaces';
import { Importable } from '../Import/Importable';
import { ExpensesSampleData } from './constants';
import { CreateExpense } from './commands/CreateExpense.service';
import { CreateExpenseDto } from './dtos/Expense.dto';
import { ImportableService } from '../Import/decorators/Import.decorator';
import { Expense } from './models/Expense.model';

@Injectable()
@ImportableService({ name: Expense.name })
export class ExpensesImportable extends Importable {
  constructor(private readonly createExpenseService: CreateExpense) {
    super();
  }

  /**
   * Importing to expense service.
   * @param {CreateExpenseDto} createAccountDTO
   */
  public importable(
    createExpenseDto: CreateExpenseDto,
    trx?: Knex.Transaction,
  ) {
    return this.createExpenseService.newExpense(createExpenseDto, trx);
  }

  /**
   * Fills what spreadsheets from other packages (QuickBooks) do not carry:
   * the payment account comes from the import params, and rows are published
   * unless the sheet says otherwise.
   * @param {Record<string, any>} createDTO
   * @param {ImportableContext} context
   */
  public transform(createDTO: Record<string, any>, context: ImportableContext) {
    const params = context.import?.paramsParsed ?? {};

    return {
      ...createDTO,
      paymentAccountId: createDTO.paymentAccountId ?? params.paymentAccountId,
      publish: createDTO.publish ?? true,
    };
  }

  /**
   * Import params validation schema.
   */
  public paramsValidationSchema() {
    return Yup.object().shape({
      paymentAccountId: Yup.number().integer().positive().nullable(),
    });
  }

  /**
   * Concurrrency controlling of the importing process.
   * @returns {number}
   */
  public get concurrency() {
    return 1;
  }

  /**
   * Retrieves the sample data that used to download accounts sample sheet.
   */
  public sampleData(): any[] {
    return ExpensesSampleData;
  }
}
