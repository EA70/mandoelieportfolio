export function hasReadableContent(value: unknown): boolean {
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.some(hasReadableContent);
  if (!value || typeof value !== "object") return false;

  const node = value as Record<string, unknown>;
  // Payload Lexical documents wrap their actual nodes in `root`.
  if (node.root && hasReadableContent(node.root)) return true;
  if (node.type === "upload") return Boolean(node.value);
  if (typeof node.text === "string" && node.text.trim()) return true;
  if (Array.isArray(node.children) && node.children.some(hasReadableContent)) return true;
  if (node.type === "block" && node.fields && typeof node.fields === "object") {
    const fields = node.fields as Record<string, unknown>;
    return hasReadableContent(fields.code) || hasReadableContent(fields.content) || hasReadableContent(fields.text);
  }
  return false;
}
