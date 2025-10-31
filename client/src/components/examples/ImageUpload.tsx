import { useState } from 'react';
import ImageUpload from '../ImageUpload';
import { Button } from '@/components/ui/button';

export default function ImageUploadExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-8 bg-background">
      <Button onClick={() => setOpen(true)}>Open Image Upload</Button>
      <ImageUpload
        open={open}
        onClose={() => setOpen(false)}
        onInsert={(data) => console.log('Insert image:', data)}
      />
    </div>
  );
}
