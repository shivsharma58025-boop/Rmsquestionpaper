import { useState } from 'react';
import HeaderBuilder from '../HeaderBuilder';
import { QuestionPaper } from '@shared/schema';

export default function HeaderBuilderExample() {
  const [metadata, setMetadata] = useState<QuestionPaper['metadata']>({
    schoolName: 'RMS High School',
    location: 'Balichela, Sonari',
    term: '2nd Terminal Examination',
    session: '2025-26',
    subject: 'Computer',
    class: 'IX',
    duration: 'Two hours',
    fullMarks: 100,
    instructions: 'Attempt all questions from Section-A and any four from Section-B.',
  });

  return (
    <div className="p-8 bg-background">
      <HeaderBuilder
        format="higher"
        metadata={metadata}
        onChange={setMetadata}
      />
    </div>
  );
}
