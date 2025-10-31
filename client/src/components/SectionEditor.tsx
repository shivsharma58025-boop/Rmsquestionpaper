import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Section } from '@shared/schema';

interface SectionEditorProps {
  open: boolean;
  section: Section | null;
  onClose: () => void;
  onSave: (section: Omit<Section, 'id' | 'questions'>) => void;
}

export default function SectionEditor({ open, section, onClose, onSave }: SectionEditorProps) {
  const [label, setLabel] = useState(section?.label || 'A');
  const [title, setTitle] = useState(section?.title || '');
  const [instruction, setInstruction] = useState(section?.instruction || '');
  const [perQuestion, setPerQuestion] = useState(section?.marksDistribution.perQuestion || 1);
  const [totalQuestions, setTotalQuestions] = useState(section?.marksDistribution.totalQuestions || 10);
  const [italicInstruction, setItalicInstruction] = useState(false);
  const [boldTitle, setBoldTitle] = useState(false);

  const totalMarks = perQuestion * totalQuestions;

  const handleSave = () => {
    onSave({
      label,
      title,
      instruction,
      marksDistribution: {
        perQuestion,
        totalQuestions,
        totalMarks,
      },
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{section ? 'Edit Section' : 'Add Section'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="label">Section Label</Label>
              <Input
                id="label"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="A, B, I, II, etc."
                data-testid="input-label"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Section Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Multiple Choice Questions"
                data-testid="input-title"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="instruction">Instruction (Optional)</Label>
            <Textarea
              id="instruction"
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              placeholder="Attempt all questions"
              data-testid="textarea-instruction"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="perQuestion">Marks per Question</Label>
              <Input
                id="perQuestion"
                type="number"
                min="1"
                value={perQuestion}
                onChange={(e) => setPerQuestion(parseInt(e.target.value) || 1)}
                data-testid="input-per-question"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="totalQuestions">Total Questions</Label>
              <Input
                id="totalQuestions"
                type="number"
                min="1"
                value={totalQuestions}
                onChange={(e) => setTotalQuestions(parseInt(e.target.value) || 1)}
                data-testid="input-total-questions"
              />
            </div>

            <div className="space-y-2">
              <Label>Total Marks</Label>
              <div className="h-10 flex items-center px-3 bg-muted rounded-md text-sm font-medium">
                {totalMarks}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="italicInstruction"
                checked={italicInstruction}
                onCheckedChange={(checked) => setItalicInstruction(checked as boolean)}
                data-testid="checkbox-italic"
              />
              <Label htmlFor="italicInstruction" className="cursor-pointer">
                Italic instruction
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="boldTitle"
                checked={boldTitle}
                onCheckedChange={(checked) => setBoldTitle(checked as boolean)}
                data-testid="checkbox-bold"
              />
              <Label htmlFor="boldTitle" className="cursor-pointer">
                Bold title
              </Label>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} data-testid="button-cancel">
            Cancel
          </Button>
          <Button onClick={handleSave} data-testid="button-save">
            Save Section
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
