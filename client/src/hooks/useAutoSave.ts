import { useEffect, useRef, useState } from 'react';
import { QuestionPaper } from '@shared/schema';
import { db } from '@/lib/db';
import { useToast } from '@/hooks/use-toast';

interface AutoSaveOptions {
  debounceMs?: number;
  enableRevisions?: boolean;
}

export function useAutoSave(
  paper: QuestionPaper | null,
  options: AutoSaveOptions = {}
) {
  const { debounceMs = 500, enableRevisions = true } = options;
  const { toast } = useToast();
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'error'>('saved');
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const saveTimeoutRef = useRef<NodeJS.Timeout>();
  const lastSavedContentRef = useRef<string>('');

  useEffect(() => {
    if (!paper) return;

    const contentHash = JSON.stringify(paper);
    if (contentHash === lastSavedContentRef.current) {
      return;
    }

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    setSaveStatus('saving');

    saveTimeoutRef.current = setTimeout(async () => {
      try {
        await db.savePaper(paper, true);
        
        if (enableRevisions) {
          await db.saveRevision(paper.id, paper);
        }

        lastSavedContentRef.current = contentHash;
        setSaveStatus('saved');
        setLastSaved(new Date());
      } catch (error) {
        console.error('Auto-save failed:', error);
        setSaveStatus('error');
        toast({
          title: 'Auto-save failed',
          description: 'Your changes could not be saved automatically. Please save manually.',
          variant: 'destructive',
        });
      }
    }, debounceMs);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [paper, debounceMs, enableRevisions, toast]);

  const forceSave = async () => {
    if (!paper) return;

    try {
      setSaveStatus('saving');
      await db.savePaper(paper, false);
      
      if (enableRevisions) {
        await db.saveRevision(paper.id, paper);
      }

      lastSavedContentRef.current = JSON.stringify(paper);
      setSaveStatus('saved');
      setLastSaved(new Date());
      
      toast({
        title: 'Saved successfully',
        description: 'Your question paper has been saved.',
      });
    } catch (error) {
      console.error('Save failed:', error);
      setSaveStatus('error');
      toast({
        title: 'Save failed',
        description: 'Could not save your question paper. Please try again.',
        variant: 'destructive',
      });
      throw error;
    }
  };

  return {
    saveStatus,
    lastSaved,
    forceSave,
  };
}
