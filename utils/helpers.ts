import { Timestamp } from "firebase/firestore";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function formatDate(value?: Date | { seconds: number } | Timestamp | string): string {
  if (!value) return "—";
  if (typeof value === "string") return new Date(value).toLocaleDateString();
  if (value instanceof Timestamp) return value.toDate().toLocaleDateString();
  if (value instanceof Date) return value.toLocaleDateString();
  if ("seconds" in value) return new Date(value.seconds * 1000).toLocaleDateString();
  return "—";
}

export function toDate(value?: Date | { seconds: number } | Timestamp): Date | null {
  if (!value) return null;
  if (value instanceof Timestamp) return value.toDate();
  if (value instanceof Date) return value;
  if ("seconds" in value) return new Date(value.seconds * 1000);
  return null;
}

export function exportToCSV<T extends Record<string, unknown>>(data: T[], filename: string) {
  if (!data.length) return;
  const headers = Object.keys(data[0]);
  const rows = data.map((row) =>
    headers.map((h) => `"${String(row[h] ?? "").replace(/"/g, '""')}"`).join(",")
  );
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${filename}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
