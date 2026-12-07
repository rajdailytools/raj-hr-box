export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function escapeCsvCell(value: string | number | null | undefined): string {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function generateCsvContent(headers: string[], rows: (string | number)[][]): string {
  const headerLine = headers.map(escapeCsvCell).join(',');
  const dataLines = rows.map((row) => row.map(escapeCsvCell).join(','));
  return [headerLine, ...dataLines].join('\r\n');
}

export function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadCsv(headers: string[], rows: (string | number)[][], filename: string): void {
  const csv = '\uFEFF' + generateCsvContent(headers, rows);
  downloadFile(csv, filename.endsWith('.csv') ? filename : `${filename}.csv`, 'text/csv;charset=utf-8;');
}

export function downloadTextFile(text: string, filename: string): void {
  downloadFile(text, filename.endsWith('.txt') ? filename : `${filename}.txt`, 'text/plain;charset=utf-8;');
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function downloadWordDocument(title: string, bodyText: string, filename: string, companyHeader?: string): void {
  const paragraphs = bodyText
    .split('\n')
    .map((line) => (line.trim() === '' ? '<p style="margin:0 0 10pt 0;">&nbsp;</p>' : `<p style="margin:0 0 8pt 0;line-height:1.55;">${escapeHtml(line)}</p>`))
    .join('');

  const html = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(title)}</title>
<style>
  body { font-family: Calibri, Arial, sans-serif; font-size: 11pt; color: #172033; margin: 1in; }
  .header { border-bottom: 2px solid #3157D5; padding-bottom: 10pt; margin-bottom: 18pt; }
  .company { font-size: 16pt; font-weight: bold; color: #101B3D; margin: 0; }
  .doc-title { font-size: 12pt; color: #3157D5; margin: 4pt 0 0 0; }
</style>
</head>
<body>
  ${companyHeader ? `<div class="header"><p class="company">${escapeHtml(companyHeader)}</p><p class="doc-title">${escapeHtml(title)}</p></div>` : ''}
  ${paragraphs}
</body>
</html>`;

  downloadFile(html, filename.endsWith('.doc') ? filename : `${filename}.doc`, 'application/msword;charset=utf-8');
}

export function formatReadableDate(dateStr: string): string {
  if (!dateStr) return '[Date]';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const date = new Date(year, month, day);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysIso(baseIso: string, days: number): string {
  const parts = baseIso.split('-').map(Number);
  const date = parts.length === 3 ? new Date(parts[0], parts[1] - 1, parts[2]) : new Date();
  date.setDate(date.getDate() + days);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatCurrency(amount: number, currency: 'INR' | 'USD' | 'GBP' | 'EUR'): string {
  const locales: Record<'INR' | 'USD' | 'GBP' | 'EUR', string> = {
    INR: 'en-IN',
    USD: 'en-US',
    GBP: 'en-GB',
    EUR: 'de-DE',
  };
  return new Intl.NumberFormat(locales[currency], {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}
