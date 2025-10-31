import { useState } from 'react';
import TableBuilder from '../TableBuilder';
import { Button } from '@/components/ui/button';

export default function TableBuilderExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-8 bg-background">
      <Button onClick={() => setOpen(true)}>Open Table Builder</Button>
      <TableBuilder
        open={open}
        onClose={() => setOpen(false)}
        onInsert={(data) => console.log('Insert table:', data)}
      />
    </div>
  );
}
