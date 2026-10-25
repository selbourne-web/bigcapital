import { lowerCase } from 'lodash';

/**
 * Alternative sheet headers, used by other accounting packages (QuickBooks
 * exports in particular), keyed by the lower-cased entity field name.
 * Aliases are only tried when no sheet column matches the field name exactly.
 */
const FIELD_ALIASES: Record<string, string[]> = {
  'reference no': ['no', 'number', 'num', 'ref no', 'ref', 'reference'],
  'expense account': ['category', 'account'],
  'payment account': ['paid from', 'bank account', 'payment from'],
  'payment date': ['date', 'transaction date'],
  description: ['memo', 'memo description', 'notes'],
  'line description': ['memo', 'memo description'],
};

/**
 * Finds the sheet column that matches the entity field by name, then by alias.
 * Columns already claimed by another field are skipped for alias matches.
 */
export const findSheetColumnForField = (
  fieldName: string,
  sheetColumns: string[],
  claimed: Set<string> = new Set(),
): string | undefined => {
  const name = lowerCase(fieldName);
  const exact = sheetColumns.find((column) => lowerCase(column) === name);
  if (exact) return exact;

  const aliases = FIELD_ALIASES[name] ?? [];
  return sheetColumns.find(
    (column) => !claimed.has(column) && aliases.includes(lowerCase(column)),
  );
};
