import { useState } from 'react';
import SectionManager from '../SectionManager';
import { Section } from '@shared/schema';

export default function SectionManagerExample() {
  const [sections] = useState<Section[]>([
    {
      id: '1',
      label: 'A',
      title: 'Multiple Choice Questions',
      instruction: 'Tick the correct answer',
      marksDistribution: {
        perQuestion: 1,
        totalQuestions: 20,
        totalMarks: 20,
      },
      questions: [],
    },
    {
      id: '2',
      label: 'B',
      title: 'Short Answer Questions',
      marksDistribution: {
        perQuestion: 2,
        totalQuestions: 10,
        totalMarks: 20,
      },
      questions: [],
    },
  ]);

  return (
    <div className="h-screen bg-background">
      <SectionManager
        sections={sections}
        onAddSection={() => console.log('Add section')}
        onEditSection={(id) => console.log('Edit section:', id)}
        onDeleteSection={(id) => console.log('Delete section:', id)}
        onSelectSection={(id) => console.log('Select section:', id)}
        selectedSectionId="1"
      />
    </div>
  );
}
