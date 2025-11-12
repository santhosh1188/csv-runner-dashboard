import Papa from 'papaparse';
import { RunEntry } from './types';

export type ParseResult =
  | { success: true; data: RunEntry[] }
  | { success: false; error: string };

export function parseCSV(file: File): Promise<ParseResult> {
  return new Promise((resolve) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        if (result.errors.length) {
          resolve({ success: false, error: 'CSV parsing failed' });
          return;
        }

        const rows = result.data as any[];
        const expected = ['date', 'person', 'miles'];
        const headers = Object.keys(rows[0] ?? {});

        if (!expected.every((h) => headers.includes(h))) {
          resolve({ success: false, error: `Headers must be: ${expected.join(', ')}` });
          return;
        }

        const parsed: RunEntry[] = [];
        for (let i = 0; i < rows.length; i++) {
          const row = rows[i];
          const line = i + 2;

          const date = new Date(row.date);
          if (isNaN(date.getTime())) {
            resolve({ success: false, error: `Row ${line}: Invalid date` });
            return;
          }

          const miles = parseFloat(row.miles);
          if (isNaN(miles) || miles < 0) {
            resolve({ success: false, error: `Row ${line}: Invalid miles` });
            return;
          }

          parsed.push({ date, person: row.person.trim(), miles });
        }

        resolve({ success: true, data: parsed });
      },
    });
  });
}