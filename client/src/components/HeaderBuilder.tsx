import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { QuestionPaper } from "@shared/schema";

interface HeaderBuilderProps {
  format: 'primary' | 'higher';
  metadata: QuestionPaper['metadata'];
  onChange: (metadata: QuestionPaper['metadata']) => void;
}

export default function HeaderBuilder({ format, metadata, onChange }: HeaderBuilderProps) {
  const handleChange = (field: keyof QuestionPaper['metadata'], value: any) => {
    onChange({ ...metadata, [field]: value });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Paper Header</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="schoolName" className="text-sm font-medium">
              School Name
            </Label>
            <Input
              id="schoolName"
              value={metadata.schoolName}
              onChange={(e) => handleChange('schoolName', e.target.value)}
              placeholder="RMS High School"
              data-testid="input-school-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location" className="text-sm font-medium">
              Location
            </Label>
            <Input
              id="location"
              value={metadata.location}
              onChange={(e) => handleChange('location', e.target.value)}
              placeholder="Balichela, Sonari"
              data-testid="input-location"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="term" className="text-sm font-medium">
              Term
            </Label>
            <Input
              id="term"
              value={metadata.term}
              onChange={(e) => handleChange('term', e.target.value)}
              placeholder="2nd Terminal Examination"
              data-testid="input-term"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="session" className="text-sm font-medium">
              Session
            </Label>
            <Input
              id="session"
              value={metadata.session}
              onChange={(e) => handleChange('session', e.target.value)}
              placeholder="2025-26"
              data-testid="input-session"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject" className="text-sm font-medium">
              Subject
            </Label>
            <Input
              id="subject"
              value={metadata.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              placeholder="Computer"
              data-testid="input-subject"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="class" className="text-sm font-medium">
              Class
            </Label>
            <Input
              id="class"
              value={metadata.class}
              onChange={(e) => handleChange('class', e.target.value)}
              placeholder="IX"
              data-testid="input-class"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration" className="text-sm font-medium">
              Duration
            </Label>
            <Input
              id="duration"
              value={metadata.duration}
              onChange={(e) => handleChange('duration', e.target.value)}
              placeholder="Two hours"
              data-testid="input-duration"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="fullMarks" className="text-sm font-medium">
              Full Marks
            </Label>
            <Input
              id="fullMarks"
              type="number"
              value={metadata.fullMarks}
              onChange={(e) => handleChange('fullMarks', parseInt(e.target.value) || 0)}
              placeholder="100"
              data-testid="input-full-marks"
            />
          </div>
        </div>

        {format === 'higher' && (
          <div className="space-y-2">
            <Label htmlFor="instructions" className="text-sm font-medium">
              Instructions
            </Label>
            <Textarea
              id="instructions"
              value={metadata.instructions || ''}
              onChange={(e) => handleChange('instructions', e.target.value)}
              placeholder="Enter examination instructions..."
              className="min-h-[120px]"
              data-testid="textarea-instructions"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
