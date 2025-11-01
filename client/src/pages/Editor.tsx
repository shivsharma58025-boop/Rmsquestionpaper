import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import HeaderBuilder from '@/components/HeaderBuilder';
import SectionManager from '@/components/SectionManager';
import SectionEditor from '@/components/SectionEditor';
import TemplateManager from '@/components/TemplateManager';
import QuestionContentEditor from '@/components/QuestionContentEditor';
import MathInput from '@/components/MathInput';
import ImageUpload from '@/components/ImageUpload';
import TableBuilder from '@/components/TableBuilder';
import MCQBuilder from '@/components/MCQBuilder';
import PreviewPanel from '@/components/PreviewPanel';
import MarksCalculator from '@/components/MarksCalculator';
import { Section, Question, ContentBlock, Template } from '@shared/schema';
import { ArrowLeft, Save, Eye, FileDown, FolderOpen, Plus, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { useToast } from '@/hooks/use-toast';
import { useQuestionPaper } from '@/hooks/useQuestionPaper';
import { useAutoSave } from '@/hooks/useAutoSave';
import { exportToPDF } from '@/utils/pdfExport';

export default function Editor() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const params = new URLSearchParams(window.location.search);
  const format = (params.get('format') || 'higher') as 'primary' | 'higher';
  const paperId = params.get('id') || undefined;

  const { paper, setPaper, isLoading } = useQuestionPaper(paperId, format);
  const { saveStatus, lastSaved, forceSave } = useAutoSave(paper);

  const [selectedSectionId, setSelectedSectionId] = useState<string>();
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>();
  const [showPreview, setShowPreview] = useState(false);
  const [sectionEditorOpen, setSectionEditorOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<Section | null>(null);
  const [templateManagerOpen, setTemplateManagerOpen] = useState(false);
  const [templateMode, setTemplateMode] = useState<'save' | 'load'>('save');
  const [mathInputOpen, setMathInputOpen] = useState(false);
  const [imageUploadOpen, setImageUploadOpen] = useState(false);
  const [tableBuilderOpen, setTableBuilderOpen] = useState(false);
  const [mcqBuilderOpen, setMcqBuilderOpen] = useState(false);
  const [exportingPDF, setExportingPDF] = useState(false);
  const [pdfProgress, setPdfProgress] = useState(0);

  const currentSection = paper?.sections.find(s => s.id === selectedSectionId);
  const currentQuestion = currentSection?.questions.find(q => q.id === selectedQuestionId);

  useEffect(() => {
    if (paper && paper.sections.length > 0 && !selectedSectionId) {
      setSelectedSectionId(paper.sections[0].id);
    }
  }, [paper?.sections, selectedSectionId]);

  const handleAddSection = () => {
    setEditingSection(null);
    setSectionEditorOpen(true);
  };

  const handleEditSection = (id: string) => {
    const section = paper?.sections.find(s => s.id === id);
    if (section) {
      setEditingSection(section);
      setSectionEditorOpen(true);
    }
  };

  const handleDeleteSection = (id: string) => {
    if (!paper) return;
    setPaper({
      ...paper,
      sections: paper.sections.filter(s => s.id !== id),
      updatedAt: new Date(),
    });
    toast({
      title: 'Section deleted',
      description: 'The section has been removed from the paper.',
    });
  };

  const handleSaveSection = (sectionData: Omit<Section, 'id' | 'questions'>) => {
    if (!paper) return;

    if (editingSection) {
      setPaper({
        ...paper,
        sections: paper.sections.map(s =>
          s.id === editingSection.id ? { ...s, ...sectionData } : s
        ),
        updatedAt: new Date(),
      });
      toast({
        title: 'Section updated',
        description: 'Your changes have been saved.',
      });
    } else {
      const newSection: Section = {
        id: uuidv4(),
        ...sectionData,
        questions: [],
      };
      setPaper({
        ...paper,
        sections: [...paper.sections, newSection],
        updatedAt: new Date(),
      });
      setSelectedSectionId(newSection.id);
      toast({
        title: 'Section added',
        description: 'A new section has been created.',
      });
    }
  };

  const handleAddQuestion = () => {
    if (!paper || !selectedSectionId) return;

    const newQuestion: Question = {
      id: uuidv4(),
      number: '',
      content: [],
    };

    setPaper({
      ...paper,
      sections: paper.sections.map(s =>
        s.id === selectedSectionId
          ? { ...s, questions: [...s.questions, newQuestion] }
          : s
      ),
      updatedAt: new Date(),
    });

    setSelectedQuestionId(newQuestion.id);
  };

  const handleUpdateQuestion = (updatedQuestion: Question) => {
    if (!paper || !selectedSectionId) return;

    setPaper({
      ...paper,
      sections: paper.sections.map(s =>
        s.id === selectedSectionId
          ? {
              ...s,
              questions: s.questions.map(q =>
                q.id === updatedQuestion.id ? updatedQuestion : q
              ),
            }
          : s
      ),
      updatedAt: new Date(),
    });
  };

  const handleInsertMath = (latex: string, displayMode: 'inline' | 'block') => {
    if (!currentQuestion) return;

    const mathBlock: ContentBlock = {
      id: uuidv4(),
      type: 'math',
      data: { latex, displayMode },
    };

    handleUpdateQuestion({
      ...currentQuestion,
      content: [...currentQuestion.content, mathBlock],
    });
  };

  const handleInsertImage = (imageData: any) => {
    if (!currentQuestion) return;

    const imageBlock: ContentBlock = {
      id: uuidv4(),
      type: 'image',
      data: imageData,
    };

    handleUpdateQuestion({
      ...currentQuestion,
      content: [...currentQuestion.content, imageBlock],
    });
  };

  const handleInsertTable = (tableData: any) => {
    if (!currentQuestion) return;

    const tableBlock: ContentBlock = {
      id: uuidv4(),
      type: 'table',
      data: tableData,
    };

    handleUpdateQuestion({
      ...currentQuestion,
      content: [...currentQuestion.content, tableBlock],
    });
  };

  const handleInsertMCQ = (mcqData: any) => {
    if (!currentQuestion) return;

    const mcqBlock: ContentBlock = {
      id: uuidv4(),
      type: 'mcq',
      data: mcqData,
    };

    handleUpdateQuestion({
      ...currentQuestion,
      content: [...currentQuestion.content, mcqBlock],
    });
  };

  const handleLoadTemplate = (template: Template) => {
    if (!paper) return;

    setPaper({
      ...paper,
      metadata: template.metadata,
      sections: template.sections.map(s => ({
        ...s,
        id: uuidv4(),
        questions: [],
      })),
      updatedAt: new Date(),
    });
  };

  const handleExportPDF = async () => {
    if (!paper) return;

    try {
      setExportingPDF(true);
      setPdfProgress(0);

      await exportToPDF(paper, {
        onProgress: setPdfProgress,
        onError: (error) => {
          toast({
            title: 'PDF export failed',
            description: error.message,
            variant: 'destructive',
          });
        },
      });

      toast({
        title: 'PDF exported',
        description: 'Your question paper has been downloaded.',
      });
    } catch (error) {
      console.error('PDF export error:', error);
    } finally {
      setExportingPDF(false);
      setPdfProgress(0);
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!paper) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Failed to load paper</p>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <div className="h-14 border-b border-border flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setLocation('/')}
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <Input
            value={`${paper.metadata.subject || 'Untitled'} - ${paper.metadata.class || 'Paper'}`}
            className="w-64 h-9 border-0 bg-transparent font-medium"
            placeholder="Paper name"
            readOnly
          />
          <Badge
            variant={saveStatus === 'saved' ? 'outline' : 'secondary'}
            className="gap-1"
          >
            {saveStatus === 'saved' && <CheckCircle2 className="w-3 h-3" />}
            {saveStatus === 'saving' && <Clock className="w-3 h-3" />}
            {saveStatus === 'error' && <AlertCircle className="w-3 h-3" />}
            {saveStatus === 'saved' && lastSaved
              ? `Saved ${lastSaved.toLocaleTimeString()}`
              : saveStatus === 'saving'
              ? 'Saving...'
              : 'Error'}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setTemplateMode('load');
              setTemplateManagerOpen(true);
            }}
            data-testid="button-load-template"
          >
            <FolderOpen className="w-4 h-4 mr-2" />
            Load Template
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setTemplateMode('save');
              setTemplateManagerOpen(true);
            }}
            data-testid="button-save-template"
          >
            Save as Template
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={forceSave}
            data-testid="button-save"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Now
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowPreview(!showPreview)}
            data-testid="button-toggle-preview"
          >
            <Eye className="w-4 h-4 mr-2" />
            {showPreview ? 'Hide' : 'Show'} Preview
          </Button>
          <Button
            size="sm"
            onClick={handleExportPDF}
            disabled={exportingPDF}
            data-testid="button-export"
          >
            <FileDown className="w-4 h-4 mr-2" />
            {exportingPDF ? `Exporting ${pdfProgress}%` : 'Export PDF'}
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-80 border-r border-border bg-background">
          <SectionManager
            sections={paper.sections}
            onAddSection={handleAddSection}
            onEditSection={handleEditSection}
            onDeleteSection={handleDeleteSection}
            onSelectSection={setSelectedSectionId}
            selectedSectionId={selectedSectionId}
          />
        </div>

        <div className={`flex-1 flex flex-col overflow-hidden ${showPreview ? 'w-1/2' : ''}`}>
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-4xl mx-auto p-8 space-y-6">
              <HeaderBuilder
                format={paper.format}
                metadata={paper.metadata}
                onChange={(metadata) =>
                  setPaper({ ...paper, metadata, updatedAt: new Date() })
                }
              />

              {currentSection && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-foreground">
                      Section {currentSection.label}: Questions
                    </h2>
                    <Button
                      size="sm"
                      onClick={handleAddQuestion}
                      data-testid="button-add-question"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Question
                    </Button>
                  </div>

                  {currentSection.questions.length === 0 ? (
                    <div className="border border-dashed border-border rounded-lg p-12 text-center">
                      <p className="text-muted-foreground mb-4">
                        No questions in this section yet
                      </p>
                      <Button onClick={handleAddQuestion} data-testid="button-add-first-question">
                        <Plus className="w-4 h-4 mr-2" />
                        Add First Question
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {currentSection.questions.map((question, idx) => (
                        <div
                          key={question.id}
                          className={`border border-border rounded-lg p-4 ${
                            selectedQuestionId === question.id ? 'ring-2 ring-primary' : ''
                          }`}
                          onClick={() => setSelectedQuestionId(question.id)}
                        >
                          <div className="flex items-center gap-2 mb-3">
                            <span className="font-semibold">Question {idx + 1}</span>
                          </div>

                          {selectedQuestionId === question.id ? (
                            <QuestionContentEditor
                              question={question}
                              onChange={handleUpdateQuestion}
                              onMathClick={() => setMathInputOpen(true)}
                              onImageClick={() => setImageUploadOpen(true)}
                              onTableClick={() => setTableBuilderOpen(true)}
                              onMCQClick={() => setMcqBuilderOpen(true)}
                            />
                          ) : (
                            <div className="text-sm text-muted-foreground">
                              {question.content.length === 0
                                ? 'Click to edit'
                                : `${question.content.length} content block${
                                    question.content.length !== 1 ? 's' : ''
                                  }`}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {showPreview && (
          <div className="w-1/2 border-l border-border">
            <PreviewPanel
              paper={paper}
              onClose={() => setShowPreview(false)}
              onExportPDF={handleExportPDF}
              onPrint={() => window.print()}
            />
          </div>
        )}
      </div>

      <MarksCalculator sections={paper.sections} totalMarks={paper.metadata.fullMarks} />

      <SectionEditor
        open={sectionEditorOpen}
        section={editingSection}
        onClose={() => setSectionEditorOpen(false)}
        onSave={handleSaveSection}
      />

      <TemplateManager
        open={templateManagerOpen}
        mode={templateMode}
        currentPaper={paper}
        onClose={() => setTemplateManagerOpen(false)}
        onLoadTemplate={handleLoadTemplate}
      />

      <MathInput
        open={mathInputOpen}
        onClose={() => setMathInputOpen(false)}
        onInsert={handleInsertMath}
      />

      <ImageUpload
        open={imageUploadOpen}
        onClose={() => setImageUploadOpen(false)}
        onInsert={handleInsertImage}
      />

      <TableBuilder
        open={tableBuilderOpen}
        onClose={() => setTableBuilderOpen(false)}
        onInsert={handleInsertTable}
      />

      <MCQBuilder
        open={mcqBuilderOpen}
        onClose={() => setMcqBuilderOpen(false)}
        onInsert={handleInsertMCQ}
      />
    </div>
  );
}
