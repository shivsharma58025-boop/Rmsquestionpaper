import MarksCalculator from '../MarksCalculator';
import { Section } from '@shared/schema';

export default function MarksCalculatorExample() {
  const mockSections: Section[] = [
    {
      id: '1',
      label: 'A',
      title: 'MCQ',
      marksDistribution: {
        perQuestion: 1,
        totalQuestions: 40,
        totalMarks: 40,
      },
      questions: [],
    },
    {
      id: '2',
      label: 'B',
      title: 'Short Answer',
      marksDistribution: {
        perQuestion: 3,
        totalQuestions: 15,
        totalMarks: 45,
      },
      questions: [],
    },
  ];

  return (
    <div className="h-screen bg-background relative">
      <div className="p-8">
        <p className="text-muted-foreground">Scroll down to see the marks calculator at the bottom</p>
      </div>
      <MarksCalculator sections={mockSections} totalMarks={100} />
    </div>
  );
}
