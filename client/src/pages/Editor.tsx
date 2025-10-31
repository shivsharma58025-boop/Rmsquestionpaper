import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import HeaderBuilder from '@/components/HeaderBuilder';
import SectionManager from '@/components/SectionManager';
import SectionEditor from '@/components/SectionEditor';
import EditorToolbar from '@/components/EditorToolbar';
import MathInput from '@/components/MathInput';
import ImageUpload from '@/components/ImageUpload';
import TableBuilder from '@/components/TableBuilder';
import MCQBuilder from '@/components/MCQBuilder';
import PreviewPanel from '@/components/PreviewPanel';
import MarksCalculator from '@/components/MarksCalculator';
import { QuestionPaper, Section } from '@shared/schema';
import { ArrowLeft, Save, Eye, FileDown } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { useToast } from '@/hooks/use-toast';

export default function Editor() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const params = new URLSearchParams(window.location.search);
  const format = (params.get('format') || 'higher') as 'primary' | 'higher';

  const [paper, setPaper] = useState<QuestionPaper>({
    id: uuidv4(),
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
      instructions: format === 'higher' ? 'Attempt all questions from Section-A and any four from Section-B.' : undefined,
    },
    sections: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  const [selectedSectionId, setSelectedSectionId] = useState<string>();
  const [showPreview, setShowPreview] = useState(false);
  const [sectionEditorOpen, setSectionEditorOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<Section | null>(null);
  const [mathInputOpen, setMathInputOpen] = useState(false);
  const [imageUploadOpen, setImageUploadOpen] = useState(false);
  const [tableBuilderOpen, setTableBuilderOpen] = useState(false);
  const [mcqBuilderOpen, setMcqBuilderOpen] = useState(false);

  const handleAddSection = () => {
    setEditingSection(null);
    setSectionEditorOpen(true);
  };

  const handleEditSection = (id: string) => {
    const section = paper.sections.find(s => s.id === id);
    if (section) {
      setEditingSection(section);
      setSectionEditorOpen(true);
    }
  };

  const handleDeleteSection = (id: string) => {
    setPaper(prev => ({
      ...prev,
      sections: prev.sections.filter(s => s.id !== id),
      updatedAt: new Date(),
    }));
    toast({
      title: 'Section deleted',
      description: 'The section has been removed from the paper.',
    });
  };

  const handleSaveSection = (sectionData: Omit<Section, 'id' | 'questions'>) => {
    if (editingSection) {
      setPaper(prev => ({
        ...prev,
        sections: prev.sections.map(s =>
          s.id === editingSection.id
            ? { ...s, ...sectionData }
            : s
        ),
        updatedAt: new Date(),
      }));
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
      setPaper(prev => ({
        ...prev,
        sections: [...prev.sections, newSection],
        updatedAt: new Date(),
      }));
      toast({
        title: 'Section added',
        description: 'A new section has been created.',
      });
    }
  };

  const handleSave = () => {
    toast({
      title: 'Paper saved',
      description: 'Your question paper has been saved successfully.',
    });
  };

  const handleExportPDF = () => {
    toast({
      title: 'Exporting PDF',
      description: 'Your PDF is being generated...',
    });
  };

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
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={handleSave}
            data-testid="button-save"
          >
            <Save className="w-4 h-4 mr-2" />
            Save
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
            data-testid="button-export"
          >
            <FileDown className="w-4 h-4 mr-2" />
            Export PDF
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
                  setPaper(prev => ({ ...prev, metadata, updatedAt: new Date() }))
                }
              />

              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-foreground">Question Editor</h2>
                <div className="border border-border rounded-md overflow-hidden">
                  <EditorToolbar
                    onBold={() => console.log('Bold')}
                    onItalic={() => console.log('Italic')}
                    onUnderline={() => console.log('Underline')}
                    onMath={() => setMathInputOpen(true)}
                    onImage={() => setImageUploadOpen(true)}
                    onTable={() => setTableBuilderOpen(true)}
                    onMCQ={() => setMcqBuilderOpen(true)}
                    onAlignLeft={() => console.log('Align Left')}
                    onAlignCenter={() => console.log('Align Center')}
                    onAlignRight={() => console.log('Align Right')}
                    onUndo={() => console.log('Undo')}
                    onRedo={() => console.log('Redo')}
                  />
                  <div className="p-6 min-h-[400px] bg-background">
                    <p className="text-muted-foreground text-sm">
                      {selectedSectionId
                        ? 'Start typing your question here...'
                        : 'Select a section from the sidebar to add questions'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {showPreview && (
          <div className="w-1/2 border-l border-border">
            <PreviewPanel
              paper={paper}
              onClose={() => setShowPreview(false)}
              onExportPDF={handleExportPDF}
              onPrint={() => toast({ title: 'Printing...', description: 'Opening print dialog' })}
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

      <MathInput
        open={mathInputOpen}
        onClose={() => setMathInputOpen(false)}
        onInsert={(latex, mode) => console.log('Insert math:', latex, mode)}
      />

      <ImageUpload
        open={imageUploadOpen}
        onClose={() => setImageUploadOpen(false)}
        onInsert={(data) => console.log('Insert image:', data)}
      />

      <TableBuilder
        open={tableBuilderOpen}
        onClose={() => setTableBuilderOpen(false)}
        onInsert={(data) => console.log('Insert table:', data)}
      />

      <MCQBuilder
        open={mcqBuilderOpen}
        onClose={() => setMcqBuilderOpen(false)}
        onInsert={(data) => console.log('Insert MCQ:', data)}
      />
    </div>
  );
}
