import { useCallback, useState } from 'react';
import { archiveToSheets } from 'zitejs/api';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@project/components/ui/alert-dialog';
import { toast } from 'sonner';

/** Archive to Google Sheets: `ask` opens the question, `dialog` is the question itself. */
export function useArchive() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const ask = useCallback(() => setOpen(true), []);

  const run = async () => {
    setOpen(false);
    setBusy(true);
    try {
      const r = await archiveToSheets({});
      toast.success(`Archived to Google Sheets: ${r.added} new, ${r.updated} updated rows`, {
        action: { label: 'Open', onClick: () => window.open(r.url, '_blank') },
      });
    } catch (e) {
      toast.error((e as Error).message || 'Archive failed');
    } finally {
      setBusy(false);
    }
  };

  const dialog = (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Archive to Google Sheets now?</AlertDialogTitle>
          <AlertDialogDescription>
            Products, customers, orders, order items, payments, expenses, suppliers and purchases are merged into the same tabs in your "Vapes Bulk Ordering" spreadsheet: existing rows are updated and new ones added. Nothing in the app is changed or deleted.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={run}>Archive now</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
  return { ask, busy, dialog };
}
