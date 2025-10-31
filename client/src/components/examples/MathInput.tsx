import { useState } from 'react';
import MathInput from '../MathInput';
import { Button } from '@/components/ui/button';

export default function MathInputExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-8 bg-background">
      <Button onClick={() => setOpen(true)}>Open Math Input</Button>
      <MathInput
        open={open}
        onClose={() => setOpen(false)}
        onInsert={(latex, mode) => console.log('Insert:', latex, mode)}
      />
    </div>
  );
}
