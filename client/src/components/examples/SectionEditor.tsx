import { useState } from 'react';
import SectionEditor from '../SectionEditor';
import { Button } from '@/components/ui/button';

export default function SectionEditorExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-8 bg-background">
      <Button onClick={() => setOpen(true)}>Open Section Editor</Button>
      <SectionEditor
        open={open}
        section={null}
        onClose={() => setOpen(false)}
        onSave={(data) => console.log('Save section:', data)}
      />
    </div>
  );
}
