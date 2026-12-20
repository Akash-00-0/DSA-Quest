export function firstName(name: unknown): string | null {
  if (typeof name !== "string") return null;
  return name.trim().split(/\s+/)[0] || null;
}

export function profileImageUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}
