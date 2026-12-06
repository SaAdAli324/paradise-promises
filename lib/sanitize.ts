const HTML_ESCAPE_MAP: Readonly<Record<string, string>> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const FORMULA_TRIGGER_PATTERN = /^[=+\-@\t\r]/;

/** Escapes HTML special characters before interpolating user values into email bodies. */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char] ?? char);
}

/** Neutralizes potential spreadsheet formula-injection prefixes prior to Sheet webhook export. */
export function neutralizeSpreadsheetCell(value: string): string {
  const cleaned = value.replace(/\0/g, "").trim();
  if (FORMULA_TRIGGER_PATTERN.test(cleaned)) {
    return `'${cleaned}`;
  }
  return cleaned;
}
