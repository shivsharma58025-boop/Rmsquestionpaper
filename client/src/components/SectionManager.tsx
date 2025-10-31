import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Edit, Trash2, ChevronRight, ChevronDown } from "lucide-react";
import { Section } from "@shared/schema";
import { useState } from "react";

interface SectionManagerProps {
  sections: Section[];
  onAddSection: () => void;
  onEditSection: (id: string) => void;
  onDeleteSection: (id: string) => void;
  onSelectSection: (id: string) => void;
  selectedSectionId?: string;
}

export default function SectionManager({
  sections,
  onAddSection,
  onEditSection,
  onDeleteSection,
  onSelectSection,
  selectedSectionId,
}: SectionManagerProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(sections.map(s => s.id)));

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedSections(newExpanded);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold mb-4 text-foreground">Sections</h2>
        <Button
          onClick={onAddSection}
          className="w-full"
          variant="outline"
          data-testid="button-add-section"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Section
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        <div className="space-y-1">
          {sections.map((section) => (
            <div key={section.id}>
              <Card
                className={`hover-elevate cursor-pointer overflow-visible ${
                  selectedSectionId === section.id ? 'bg-accent' : ''
                }`}
                onClick={() => onSelectSection(section.id)}
                data-testid={`card-section-${section.id}`}
              >
                <div className="p-3">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpand(section.id);
                      }}
                      className="hover-elevate active-elevate-2 rounded-sm p-1 overflow-visible"
                      data-testid={`button-toggle-${section.id}`}
                    >
                      {expandedSections.has(section.id) ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate text-foreground">
                        {section.label}. {section.title}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {section.marksDistribution.totalMarks} marks
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditSection(section.id);
                        }}
                        data-testid={`button-edit-${section.id}`}
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteSection(section.id);
                        }}
                        data-testid={`button-delete-${section.id}`}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>

                  {expandedSections.has(section.id) && section.questions.length > 0 && (
                    <div className="mt-3 ml-6 space-y-1">
                      {section.questions.map((question, idx) => (
                        <div
                          key={question.id}
                          className="text-xs text-muted-foreground pl-2 py-1"
                        >
                          Question {idx + 1}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
