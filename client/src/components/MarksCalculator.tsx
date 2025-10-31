import { Section } from "@shared/schema";
import { AlertCircle, CheckCircle2 } from "lucide-react";

interface MarksCalculatorProps {
  sections: Section[];
  totalMarks: number;
}

export default function MarksCalculator({ sections, totalMarks }: MarksCalculatorProps) {
  const calculatedTotal = sections.reduce(
    (sum, section) => sum + section.marksDistribution.totalMarks,
    0
  );

  const isValid = calculatedTotal === totalMarks;
  const difference = totalMarks - calculatedTotal;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-card border-t border-border flex items-center justify-between px-6 z-20">
      <div className="flex items-center gap-6">
        {sections.map((section) => (
          <div key={section.id} className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Section {section.label}:</span>
            <span className="font-medium text-foreground">
              {section.marksDistribution.totalMarks}/{section.marksDistribution.totalMarks}
            </span>
            <CheckCircle2 className="w-4 h-4 text-green-500" />
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <div className="text-sm">
          <span className="text-muted-foreground mr-2">Total:</span>
          <span className={`font-semibold text-base ${isValid ? 'text-foreground' : 'text-destructive'}`}>
            {calculatedTotal}/{totalMarks} marks
          </span>
        </div>

        {!isValid && (
          <div className="flex items-center gap-2 text-sm text-destructive">
            <AlertCircle className="w-4 h-4" />
            <span>
              {difference > 0 ? `${difference} marks short` : `${Math.abs(difference)} marks over`}
            </span>
          </div>
        )}

        {isValid && (
          <div className="flex items-center gap-2 text-sm text-green-600">
            <CheckCircle2 className="w-4 h-4" />
            <span>All validated</span>
          </div>
        )}
      </div>
    </div>
  );
}
