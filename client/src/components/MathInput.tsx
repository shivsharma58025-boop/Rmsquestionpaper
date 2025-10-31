import { useState } from 'react';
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
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';

interface MathInputProps {
  open: boolean;
  onClose: () => void;
  onInsert: (latex: string, displayMode: 'inline' | 'block') => void;
}

const MATH_TEMPLATES = [
  { label: 'x²', latex: 'x^2' },
  { label: '√x', latex: '\\sqrt{x}' },
  { label: 'x/y', latex: '\\frac{x}{y}' },
  { label: '∫', latex: '\\int' },
  { label: 'Σ', latex: '\\sum' },
  { label: 'π', latex: '\\pi' },
  { label: '≤', latex: '\\leq' },
  { label: '≥', latex: '\\geq' },
  { label: '±', latex: '\\pm' },
  { label: '×', latex: '\\times' },
  { label: '÷', latex: '\\div' },
  { label: '≠', latex: '\\neq' },
];

export default function MathInput({ open, onClose, onInsert }: MathInputProps) {
  const [latex, setLatex] = useState('');
  const [displayMode, setDisplayMode] = useState<'inline' | 'block'>('inline');
  const [error, setError] = useState('');

  const handleInsert = () => {
    if (!latex.trim()) {
      setError('Please enter a LaTeX formula');
      return;
    }
    onInsert(latex, displayMode);
    setLatex('');
    setError('');
    onClose();
  };

  const insertTemplate = (template: string) => {
    setLatex(prev => prev + template);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Insert Math Formula</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-6 gap-2">
            {MATH_TEMPLATES.map((template, idx) => (
              <Button
                key={idx}
                variant="outline"
                size="sm"
                onClick={() => insertTemplate(template.latex)}
                className="font-mono text-sm"
                data-testid={`button-template-${idx}`}
              >
                {template.label}
              </Button>
            ))}
          </div>

          <div className="space-y-2">
            <Label htmlFor="latex">LaTeX Formula</Label>
            <Input
              id="latex"
              value={latex}
              onChange={(e) => {
                setLatex(e.target.value);
                setError('');
              }}
              placeholder="\frac{a}{b} or x^2"
              className="font-mono"
              data-testid="input-latex"
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>

          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={displayMode === 'inline'}
                onChange={() => setDisplayMode('inline')}
                className="cursor-pointer"
                data-testid="radio-inline"
              />
              <span className="text-sm">Inline</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={displayMode === 'block'}
                onChange={() => setDisplayMode('block')}
                className="cursor-pointer"
                data-testid="radio-block"
              />
              <span className="text-sm">Block</span>
            </label>
          </div>

          <div className="border border-border rounded-md p-4 min-h-[100px] bg-card">
            <div className="text-sm text-muted-foreground mb-2">Preview:</div>
            {latex && (
              <div className={displayMode === 'block' ? 'text-center' : ''}>
                {displayMode === 'inline' ? (
                  <InlineMath math={latex} errorColor="#ef4444" />
                ) : (
                  <BlockMath math={latex} errorColor="#ef4444" />
                )}
              </div>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} data-testid="button-cancel">
            Cancel
          </Button>
          <Button onClick={handleInsert} data-testid="button-insert">
            Insert
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
