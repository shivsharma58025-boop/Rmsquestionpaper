import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, X } from 'lucide-react';

interface MCQBuilderProps {
  open: boolean;
  onClose: () => void;
  onInsert: (mcqData: {
    question: string;
    options: Array<{ label: string; text: string }>;
    style: 'abc' | 'roman' | 'numeric';
  }) => void;
}

const OPTION_STYLES = {
  abc: ['(a)', '(b)', '(c)', '(d)', '(e)', '(f)'],
  roman: ['(i)', '(ii)', '(iii)', '(iv)', '(v)', '(vi)'],
  numeric: ['1.', '2.', '3.', '4.', '5.', '6.'],
};

export default function MCQBuilder({ open, onClose, onInsert }: MCQBuilderProps) {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [style, setStyle] = useState<'abc' | 'roman' | 'numeric'>('abc');

  const addOption = () => {
    if (options.length < 6) {
      setOptions([...options, '']);
    }
  };

  const removeOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleInsert = () => {
    if (!question.trim()) {
      return;
    }
    const formattedOptions = options.map((text, idx) => ({
      label: OPTION_STYLES[style][idx],
      text,
    }));
    onInsert({ question, options: formattedOptions, style });
    setQuestion('');
    setOptions(['', '']);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Build Multiple Choice Question</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="question">Question</Label>
            <Textarea
              id="question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Enter your question here..."
              className="min-h-[80px]"
              data-testid="textarea-question"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="style">Option Style</Label>
            <Select value={style} onValueChange={(v) => setStyle(v as any)}>
              <SelectTrigger data-testid="select-style">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="abc">(a) (b) (c)</SelectItem>
                <SelectItem value="roman">(i) (ii) (iii)</SelectItem>
                <SelectItem value="numeric">1. 2. 3.</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Options</Label>
              <Button
                size="sm"
                variant="outline"
                onClick={addOption}
                disabled={options.length >= 6}
                data-testid="button-add-option"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Option
              </Button>
            </div>

            {options.map((option, idx) => (
              <div key={idx} className="flex gap-2">
                <div className="flex items-center justify-center w-12 text-sm font-medium text-muted-foreground">
                  {OPTION_STYLES[style][idx]}
                </div>
                <Input
                  value={option}
                  onChange={(e) => updateOption(idx, e.target.value)}
                  placeholder={`Option ${idx + 1}`}
                  data-testid={`input-option-${idx}`}
                />
                {options.length > 2 && (
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => removeOption(idx)}
                    data-testid={`button-remove-${idx}`}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} data-testid="button-cancel">
            Cancel
          </Button>
          <Button onClick={handleInsert} disabled={!question.trim()} data-testid="button-insert">
            Insert MCQ
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
