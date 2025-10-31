import { useState } from 'react';
import MCQBuilder from '../MCQBuilder';
import { Button } from '@/components/ui/button';

export default function MCQBuilderExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-8 bg-background">
      <Button onClick={() => setOpen(true)}>Open MCQ Builder</Button>
      <MCQBuilder
        open={open}
        onClose={() => setOpen(false)}
        onInsert={(data) => console.log('Insert MCQ:', data)}
      />
    </div>
  );
}
