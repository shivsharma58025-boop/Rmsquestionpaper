import PreviewPanel from '../PreviewPanel';
import { QuestionPaper } from '@shared/schema';

export default function PreviewPanelExample() {
  const mockPaper: QuestionPaper = {
    id: '1',
    format: 'higher',
    metadata: {
      schoolName: 'R.M.S High School',
      location: 'Balichela Sonari',
      term: 'Second Term Examination',
      session: '2025-26',
      subject: 'Computer Application',
      class: 'IX',
      duration: 'Two hours',
      fullMarks: 100,
      instructions:
        'Answers to this Paper must be written on the paper provided separately.\nYou will not be allowed to write during the first 15 minutes.\nAttempt all questions from Section-A and any four from Section-B.',
    },
    sections: [
      {
        id: '1',
        label: 'A',
        title: 'Multiple Choice Questions',
        marksDistribution: {
          perQuestion: 1,
          totalQuestions: 20,
          totalMarks: 20,
        },
        questions: [],
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  return (
    <div className="h-screen bg-background">
      <PreviewPanel
        paper={mockPaper}
        onClose={() => console.log('Close preview')}
        onExportPDF={() => console.log('Export PDF')}
        onPrint={() => console.log('Print')}
      />
    </div>
  );
}
