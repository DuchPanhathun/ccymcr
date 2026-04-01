/** Inserts line breaks before inline numbered items (Khmer ១.–៩. or ASCII 1.–99.) so each list line displays on its own row. */
export function formatInlineNumberedListForDisplay(text: string): string {
  const khmerBeforeNumber = /\s+(?=[០-៩]\.)/g;
  const asciiBeforeNumber = /\s+(?=\d{1,2}\.)/g;
  if ((text.match(khmerBeforeNumber) || []).length >= 1) {
    return text.replace(khmerBeforeNumber, "\n").trim();
  }
  if ((text.match(asciiBeforeNumber) || []).length >= 1) {
    return text.replace(asciiBeforeNumber, "\n").trim();
  }
  return text;
}
