import { useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Upload, X, Lock, Unlock, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';

interface ImageUploadProps {
  open: boolean;
  onClose: () => void;
  onInsert: (imageData: {
    src: string;
    width: number;
    height: number;
    alignment: 'left' | 'center' | 'right';
  }) => void;
}

export default function ImageUpload({ open, onClose, onInsert }: ImageUploadProps) {
  const [imageSrc, setImageSrc] = useState<string>('');
  const [width, setWidth] = useState(400);
  const [height, setHeight] = useState(300);
  const [aspectRatioLocked, setAspectRatioLocked] = useState(true);
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>('center');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const aspectRatio = useRef(4 / 3);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          setImageSrc(event.target?.result as string);
          setWidth(img.width);
          setHeight(img.height);
          aspectRatio.current = img.width / img.height;
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleWidthChange = (newWidth: number) => {
    setWidth(newWidth);
    if (aspectRatioLocked) {
      setHeight(Math.round(newWidth / aspectRatio.current));
    }
  };

  const handleHeightChange = (newHeight: number) => {
    setHeight(newHeight);
    if (aspectRatioLocked) {
      setWidth(Math.round(newHeight * aspectRatio.current));
    }
  };

  const handleInsert = () => {
    if (imageSrc) {
      onInsert({ src: imageSrc, width, height, alignment });
      setImageSrc('');
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Upload Image</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {!imageSrc ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-border rounded-lg p-12 text-center cursor-pointer hover-elevate active-elevate-2 overflow-visible"
              data-testid="dropzone-image"
            >
              <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-2">
                Drop images here or click to browse
              </p>
              <p className="text-xs text-muted-foreground">
                Supports: JPG, PNG, GIF
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                data-testid="input-file"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative border border-border rounded-lg p-4 bg-card">
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute top-2 right-2 h-8 w-8"
                  onClick={() => setImageSrc('')}
                  data-testid="button-remove-image"
                >
                  <X className="w-4 h-4" />
                </Button>
                <img
                  src={imageSrc}
                  alt="Preview"
                  className="max-w-full h-auto mx-auto"
                  style={{ maxHeight: '300px' }}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="width">Width (px)</Label>
                  <Input
                    id="width"
                    type="number"
                    value={width}
                    onChange={(e) => handleWidthChange(parseInt(e.target.value) || 0)}
                    data-testid="input-width"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height">Height (px)</Label>
                  <div className="flex gap-2">
                    <Input
                      id="height"
                      type="number"
                      value={height}
                      onChange={(e) => handleHeightChange(parseInt(e.target.value) || 0)}
                      data-testid="input-height"
                    />
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => setAspectRatioLocked(!aspectRatioLocked)}
                      data-testid="button-lock-ratio"
                    >
                      {aspectRatioLocked ? (
                        <Lock className="w-4 h-4" />
                      ) : (
                        <Unlock className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Alignment</Label>
                <div className="flex gap-2">
                  <Button
                    variant={alignment === 'left' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setAlignment('left')}
                    data-testid="button-align-left"
                  >
                    <AlignLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={alignment === 'center' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setAlignment('center')}
                    data-testid="button-align-center"
                  >
                    <AlignCenter className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={alignment === 'right' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setAlignment('right')}
                    data-testid="button-align-right"
                  >
                    <AlignRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} data-testid="button-cancel">
            Cancel
          </Button>
          <Button onClick={handleInsert} disabled={!imageSrc} data-testid="button-insert">
            Insert
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
