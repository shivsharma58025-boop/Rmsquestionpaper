import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { Template, QuestionPaper } from '@shared/schema';
import { db } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';
import { FileText, Trash2, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface TemplateManagerProps {
  open: boolean;
  mode: 'save' | 'load';
  currentPaper?: QuestionPaper;
  onClose: () => void;
  onLoadTemplate?: (template: Template) => void;
}

export default function TemplateManager({
  open,
  mode,
  currentPaper,
  onClose,
  onLoadTemplate,
}: TemplateManagerProps) {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [templateName, setTemplateName] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (open) {
      loadTemplates();
    }
  }, [open]);

  const loadTemplates = async () => {
    try {
      setLoading(true);
      const allTemplates = await db.getAllTemplates();
      setTemplates(allTemplates.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));
    } catch (error) {
      console.error('Failed to load templates:', error);
      toast({
        title: 'Error',
        description: 'Failed to load templates',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTemplate = async () => {
    if (!currentPaper || !templateName.trim()) {
      toast({
        title: 'Invalid input',
        description: 'Please enter a template name',
        variant: 'destructive',
      });
      return;
    }

    try {
      const template: Template = {
        id: uuidv4(),
        name: templateName.trim(),
        format: currentPaper.format,
        metadata: currentPaper.metadata,
        sections: currentPaper.sections,
        createdAt: new Date(),
      };

      await db.saveTemplate(template);
      
      toast({
        title: 'Template saved',
        description: `Template "${templateName}" has been saved successfully.`,
      });

      setTemplateName('');
      onClose();
    } catch (error) {
      console.error('Failed to save template:', error);
      toast({
        title: 'Error',
        description: 'Failed to save template',
        variant: 'destructive',
      });
    }
  };

  const handleLoadTemplate = (template: Template) => {
    onLoadTemplate?.(template);
    toast({
      title: 'Template loaded',
      description: `Template "${template.name}" has been loaded.`,
    });
    onClose();
  };

  const handleDeleteTemplate = async (id: string, name: string) => {
    try {
      await db.deleteTemplate(id);
      setTemplates(templates.filter(t => t.id !== id));
      
      toast({
        title: 'Template deleted',
        description: `Template "${name}" has been deleted.`,
      });
    } catch (error) {
      console.error('Failed to delete template:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete template',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>
            {mode === 'save' ? 'Save as Template' : 'Load Template'}
          </DialogTitle>
          <DialogDescription>
            {mode === 'save' 
              ? 'Save your current paper structure as a reusable template'
              : 'Choose a template to load into the editor'
            }
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {mode === 'save' ? (
            <div className="space-y-2">
              <Label htmlFor="templateName">Template Name</Label>
              <Input
                id="templateName"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="e.g., Science Class IX Template"
                data-testid="input-template-name"
              />
            </div>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {loading ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  Loading templates...
                </p>
              ) : templates.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No templates saved yet
                </p>
              ) : (
                templates.map((template) => (
                  <Card
                    key={template.id}
                    className="p-4 hover-elevate cursor-pointer overflow-visible"
                    data-testid={`card-template-${template.id}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <FileText className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                          <h3 className="font-medium text-sm truncate">
                            {template.name}
                          </h3>
                        </div>
                        <div className="text-xs text-muted-foreground space-y-1">
                          <p>
                            Format: {template.format === 'primary' ? 'Primary' : 'Higher'} • 
                            {' '}{template.sections.length} section{template.sections.length !== 1 ? 's' : ''}
                          </p>
                          <p>
                            Created: {template.createdAt.toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleLoadTemplate(template)}
                          className="h-8 w-8"
                          data-testid={`button-load-${template.id}`}
                        >
                          <Download className="w-3 h-3" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleDeleteTemplate(template.id, template.name)}
                          className="h-8 w-8"
                          data-testid={`button-delete-${template.id}`}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} data-testid="button-cancel">
            Cancel
          </Button>
          {mode === 'save' && (
            <Button
              onClick={handleSaveTemplate}
              disabled={!templateName.trim()}
              data-testid="button-save-template"
            >
              Save Template
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
