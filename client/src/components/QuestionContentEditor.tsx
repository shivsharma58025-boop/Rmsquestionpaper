import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ContentBlock, Question } from '@shared/schema';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { InlineMath, BlockMath } from 'react-katex';

interface QuestionContentEditorProps {
  question: Question;
  onChange: (question: Question) => void;
  onMathClick: () => void;
  onImageClick: () => void;
  onTableClick: () => void;
  onMCQClick: () => void;
}

export default function QuestionContentEditor({
  question,
  onChange,
  onMathClick,
  onImageClick,
  onTableClick,
  onMCQClick,
}: QuestionContentEditorProps) {
  const [activeBlockId, setActiveBlockId] = useState<string>();

  const addTextBlock = () => {
    const newBlock: ContentBlock = {
      id: uuidv4(),
      type: 'text',
      data: { html: '', formatting: [] },
    };

    onChange({
      ...question,
      content: [...question.content, newBlock],
    });
    setActiveBlockId(newBlock.id);
  };

  const updateBlock = (blockId: string, data: any) => {
    onChange({
      ...question,
      content: question.content.map(block =>
        block.id === blockId ? { ...block, data: { ...block.data, ...data } } : block
      ),
    });
  };

  const deleteBlock = (blockId: string) => {
    onChange({
      ...question,
      content: question.content.filter(block => block.id !== blockId),
    });
  };

  const renderBlock = (block: ContentBlock) => {
    switch (block.type) {
      case 'text':
        return (
          <Textarea
            value={block.data.html || ''}
            onChange={(e) => updateBlock(block.id, { html: e.target.value })}
            placeholder="Type your question text here..."
            className="min-h-[100px]"
            data-testid={`textarea-block-${block.id}`}
          />
        );

      case 'math':
        return (
          <div className="border border-border rounded-md p-4 bg-card">
            <div className="text-xs text-muted-foreground mb-2">Math Formula:</div>
            <div className={block.data.displayMode === 'block' ? 'text-center' : ''}>
              {block.data.displayMode === 'inline' ? (
                <InlineMath math={block.data.latex} />
              ) : (
                <BlockMath math={block.data.latex} />
              )}
            </div>
            <div className="mt-2 text-xs font-mono text-muted-foreground">
              {block.data.latex}
            </div>
          </div>
        );

      case 'image':
        return (
          <div className="border border-border rounded-md p-4 bg-card">
            <img
              src={block.data.src}
              alt="Question image"
              style={{
                width: block.data.width ? `${block.data.width}px` : 'auto',
                height: block.data.height ? `${block.data.height}px` : 'auto',
                maxWidth: '100%',
              }}
              className={`${
                block.data.alignment === 'center' ? 'mx-auto' :
                block.data.alignment === 'right' ? 'ml-auto' : ''
              }`}
            />
          </div>
        );

      case 'table':
        return (
          <div className="border border-border rounded-md p-4 bg-card overflow-x-auto">
            <table className={block.data.hasBorder ? 'border-collapse w-full' : 'w-full'}>
              <tbody>
                {block.data.cells.map((row: string[], rowIdx: number) => (
                  <tr key={rowIdx}>
                    {row.map((cell: string, colIdx: number) => (
                      <td
                        key={colIdx}
                        className={block.data.hasBorder ? 'border border-border p-2' : 'p-2'}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'mcq':
        return (
          <div className="border border-border rounded-md p-4 bg-card">
            <div className="mb-3 font-medium">{block.data.question}</div>
            <div className="space-y-2">
              {block.data.options.map((option: any, idx: number) => (
                <div key={idx} className="flex gap-2">
                  <span className="font-medium">{option.label}</span>
                  <span>{option.text}</span>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {question.content.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <p className="mb-4">No content blocks yet</p>
          <Button
            size="sm"
            onClick={addTextBlock}
            data-testid="button-add-first-block"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Text Block
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {question.content.map((block, idx) => (
            <div
              key={block.id}
              className="border border-border rounded-md p-4 bg-background"
            >
              <div className="flex items-start gap-3">
                <div className="cursor-move text-muted-foreground mt-2">
                  <GripVertical className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0">
                  {renderBlock(block)}
                </div>

                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => deleteBlock(block.id)}
                  className="h-8 w-8"
                  data-testid={`button-delete-block-${block.id}`}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {question.content.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          <Button
            size="sm"
            variant="outline"
            onClick={addTextBlock}
            data-testid="button-add-text"
          >
            <Plus className="w-4 h-4 mr-2" />
            Text
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={onMathClick}
            data-testid="button-add-math"
          >
            <Plus className="w-4 h-4 mr-2" />
            Math
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={onImageClick}
            data-testid="button-add-image"
          >
            <Plus className="w-4 h-4 mr-2" />
            Image
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={onTableClick}
            data-testid="button-add-table"
          >
            <Plus className="w-4 h-4 mr-2" />
            Table
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={onMCQClick}
            data-testid="button-add-mcq"
          >
            <Plus className="w-4 h-4 mr-2" />
            MCQ
          </Button>
        </div>
      )}
    </div>
  );
}
