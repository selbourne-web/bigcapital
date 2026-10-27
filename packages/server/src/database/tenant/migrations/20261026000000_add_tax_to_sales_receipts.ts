/**
 * Sale receipts carry tax the same way sale invoices do: the total tax
 * withheld across the lines, and whether the line amounts include the tax.
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.alterTable('sales_receipts', (table) => {
    table.decimal('tax_amount_withheld', 13, 2).nullable();
    table.boolean('is_inclusive_tax').defaultTo(false);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.alterTable('sales_receipts', (table) => {
    table.dropColumn('tax_amount_withheld');
    table.dropColumn('is_inclusive_tax');
  });
};
