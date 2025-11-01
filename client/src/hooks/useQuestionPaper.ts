import { useState, useEffect } from 'react';
import { QuestionPaper } from '@shared/schema';
import { db } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

export function useQuestionPaper(paperId?: string, format: 'primary' | 'higher' = 'higher') {
  const [paper, setPaper] = useState<QuestionPaper | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadPaper() {
      try {
        setIsLoading(true);
        
        if (paperId) {
          const existingPaper = await db.getPaper(paperId);
          
          if (existingPaper) {
            if (mounted) {
              setPaper(existingPaper);
            }
            return;
          }
        }

        const drafts = await db.getDrafts();
        const lastDraft = drafts.sort((a, b) => 
          b.updatedAt.getTime() - a.updatedAt.getTime()
        )[0];

        if (lastDraft && !paperId) {
          if (mounted) {
            setPaper(lastDraft);
          }
          return;
        }

        const newPaper: QuestionPaper = {
          id: paperId || uuidv4(),
          format,
          metadata: {
            schoolName: format === 'primary' ? 'RMS High School' : 'R.M.S HIGH SCHOOL',
            location: format === 'primary' ? 'Balichela, Sonari' : 'BALICHELA SONARI',
            term: format === 'primary' ? '2nd Terminal Examination' : 'Second Term Examination',
            session: '2025-26',
            subject: '',
            class: '',
            duration: 'Two hours',
            fullMarks: 100,
            studentFields: format === 'primary',
            instructions: format === 'higher' 
              ? 'Attempt all questions from Section-A and any four from Section-B.' 
              : undefined,
          },
          sections: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        if (mounted) {
          setPaper(newPaper);
          await db.savePaper(newPaper, true);
        }
      } catch (err) {
        console.error('Failed to load paper:', err);
        if (mounted) {
          setError(err instanceof Error ? err : new Error('Failed to load paper'));
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    loadPaper();

    return () => {
      mounted = false;
    };
  }, [paperId, format]);

  return {
    paper,
    setPaper,
    isLoading,
    error,
  };
}
