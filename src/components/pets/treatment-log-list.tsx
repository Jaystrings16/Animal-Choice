
import type { HealthRecord } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableCaption } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';

interface TreatmentLogListProps {
  records: HealthRecord[];
}

export function TreatmentLogList({ records }: TreatmentLogListProps) {
  if (!records || records.length === 0) {
    return <p className="text-muted-foreground">No treatment records found for this pet.</p>;
  }

  return (
    <ScrollArea className="h-[300px] rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Treatment</TableHead>
            <TableHead>Notes</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((record) => (
            <TableRow key={record.id}>
              <TableCell>{format(new Date(record.date), 'PPP')}</TableCell>
              <TableCell className="font-medium">{record.treatment}</TableCell>
              <TableCell>{record.notes || '-'}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableCaption>A list of health treatments for your pet.</TableCaption>
      </Table>
    </ScrollArea>
  );
}
