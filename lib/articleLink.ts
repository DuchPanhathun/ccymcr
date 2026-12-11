/**
 * True for a path on someone's own computer (`file:///C:/...` or `C:\...`),
 * including one pasted after a prefix such as `/news/`. Visitors can't open these.
 */
export function isLocalFileLink(link: string): boolean {
  return /(^|\/)(file:\/|[a-z]:[\\/])/i.test(link.trim());
}

/** True when the link points at a document or image file rather than a page. */
export function isDocumentLink(link: string): boolean {
  return /\.(pdf|docx?|xlsx?|pptx?|png|jpe?g|gif|webp)([?#]|$)/i.test(link.trim());
}

export const LOCAL_FILE_LINK_MESSAGE =
  "This link points to a file on your computer, so visitors can't open it. Use the Upload File button on the Resources page instead.";
