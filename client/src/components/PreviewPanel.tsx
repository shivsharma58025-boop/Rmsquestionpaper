import { QuestionPaper } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileDown, Printer, X } from "lucide-react";

interface PreviewPanelProps {
  paper: QuestionPaper;
  onClose: () => void;
  onExportPDF: () => void;
  onPrint: () => void;
}

export default function PreviewPanel({ paper, onClose, onExportPDF, onPrint }: PreviewPanelProps) {
  const isPrimary = paper.format === 'primary';

  return (
    <div className="h-full flex flex-col bg-background">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Preview</h2>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={onPrint}
            data-testid="button-print"
          >
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
          <Button
            size="sm"
            onClick={onExportPDF}
            data-testid="button-export-pdf"
          >
            <FileDown className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={onClose}
            data-testid="button-close-preview"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 bg-muted/30">
        <Card className="w-full max-w-[794px] mx-auto p-12 bg-white shadow-lg">
          <div
            className="space-y-4"
            style={{ fontFamily: '"Times New Roman", serif' }}
          >
            {isPrimary ? (
              <div className="text-center space-y-2">
                <h1 className="text-xl font-bold uppercase">
                  {paper.metadata.schoolName}
                </h1>
                {paper.metadata.location && (
                  <p className="text-base">{paper.metadata.location}</p>
                )}
                <p className="text-base font-semibold">{paper.metadata.term}</p>
                <p className="text-base">Session: {paper.metadata.session}</p>

                <div className="flex justify-between text-sm mt-4 border-t border-b border-black py-2">
                  <span>Subject: {paper.metadata.subject}</span>
                  <span>Class: {paper.metadata.class}</span>
                  <span>Time: {paper.metadata.duration}</span>
                  <span>F.M: {paper.metadata.fullMarks}</span>
                </div>

                {paper.metadata.studentFields && (
                  <div className="text-left text-sm mt-4">
                    <div className="flex gap-4">
                      <span>Name: __________________</span>
                      <span>Sec: ____</span>
                      <span>Roll No: ____</span>
                      <span>Inv. Sign: ____</span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center space-y-2">
                <h1 className="text-xl font-bold uppercase tracking-wide">
                  {paper.metadata.schoolName}
                </h1>
                <p className="text-base uppercase tracking-wider">
                  {paper.metadata.location}
                </p>
                <p className="text-base font-semibold mt-3">
                  {paper.metadata.term} ({paper.metadata.session})
                </p>
                <p className="text-base">Subject: {paper.metadata.subject}</p>
                <p className="text-base">Class: {paper.metadata.class}</p>

                <div className="flex justify-between text-sm mt-4 border-t border-b border-black py-2">
                  <span>Maximum Marks: {paper.metadata.fullMarks}</span>
                  <span>Time allowed: {paper.metadata.duration}</span>
                </div>

                {paper.metadata.instructions && (
                  <div className="text-left text-sm italic mt-4 whitespace-pre-wrap">
                    {paper.metadata.instructions}
                  </div>
                )}
              </div>
            )}

            <div className="mt-8 space-y-6">
              {paper.sections.map((section, idx) => (
                <div key={section.id}>
                  <div className="font-bold text-base mb-2">
                    {isPrimary ? (
                      <span>
                        {section.label}. {section.title}
                      </span>
                    ) : (
                      <span>
                        SECTION {section.label} ({section.marksDistribution.totalMarks} MARKS)
                      </span>
                    )}
                  </div>

                  {section.instruction && (
                    <p className="text-sm italic mb-3">{section.instruction}</p>
                  )}

                  <div className="space-y-3">
                    {section.questions.map((question, qIdx) => (
                      <div key={question.id} className="flex gap-2">
                        <span className="font-medium">{qIdx + 1}.</span>
                        <div className="flex-1 text-muted-foreground">
                          [Question content would appear here]
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
              <span
                className="text-6xl font-bold text-muted-foreground rotate-[-45deg]"
                style={{ fontSize: '120px' }}
              >
                PREVIEW
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
