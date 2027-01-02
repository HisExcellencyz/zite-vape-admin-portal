// Export as Excel or CSV: the button and the file writer shared by the Admin Dashboard and the Partner Portal.
import { Download } from 'lucide-react';
import * as XLSX from 'xlsx';
import { Button } from '../ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';

export type Fmt = 'csv' | 'xlsx';
type Row = Record<string, string | number | null | undefined>;

export default function ExportMenu({ label = 'Export', disabled, onExport }: { label?: string; disabled?: boolean; onExport: (f: Fmt) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" disabled={disabled}><Download className="h-4 w-4 mr-2" />{label}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onExport('xlsx')}>Excel (.xlsx)</DropdownMenuItem>
        <DropdownMenuItem onClick={() => onExport('csv')}>CSV (.csv)</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Excel gets every sheet that has rows. A CSV file holds one table, so it gets the first. */
export function saveSheets(file: string, sheets: { name: string; rows: Row[] }[], fmt: Fmt) {
  const name = `${file}-${new Date().toISOString().slice(0, 10)}`;
  const sheet = (rows: Row[]) => {
    const ws = XLSX.utils.json_to_sheet(rows), keys = Object.keys(rows[0] ?? {});
    ws['!cols'] = keys.map((k) => ({ wch: Math.min(60, Math.max(10, k.length + 4, ...rows.slice(0, 500).map((r) => String(r[k] ?? '').length + 2))) }));
    if (ws['!ref']) ws['!autofilter'] = { ref: ws['!ref'] };
    return ws;
  };
  if (fmt === 'csv') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + XLSX.utils.sheet_to_csv(sheet(sheets[0].rows))], { type: 'text/csv;charset=utf-8' }));
    a.download = name + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    return;
  }
  const wb = XLSX.utils.book_new();
  sheets.filter((s, i) => !i || s.rows.length).forEach((s) => XLSX.utils.book_append_sheet(wb, sheet(s.rows), s.name));
  XLSX.writeFile(wb, name + '.xlsx');
}
