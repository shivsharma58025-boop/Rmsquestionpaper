import { Button } from "@/components/ui/button";
import {
  Bold,
  Italic,
  Underline,
  Sigma,
  Image,
  Table,
  List,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Undo,
  Redo,
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface EditorToolbarProps {
  onBold: () => void;
  onItalic: () => void;
  onUnderline: () => void;
  onMath: () => void;
  onImage: () => void;
  onTable: () => void;
  onMCQ: () => void;
  onAlignLeft: () => void;
  onAlignCenter: () => void;
  onAlignRight: () => void;
  onUndo: () => void;
  onRedo: () => void;
}

export default function EditorToolbar({
  onBold,
  onItalic,
  onUnderline,
  onMath,
  onImage,
  onTable,
  onMCQ,
  onAlignLeft,
  onAlignCenter,
  onAlignRight,
  onUndo,
  onRedo,
}: EditorToolbarProps) {
  return (
    <div className="flex items-center gap-1 p-2 border-b border-border bg-background">
      <div className="flex gap-1 pr-2 border-r border-border">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              onClick={onBold}
              className="h-9 w-9"
              data-testid="button-bold"
            >
              <Bold className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Bold (Ctrl+B)</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              onClick={onItalic}
              className="h-9 w-9"
              data-testid="button-italic"
            >
              <Italic className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Italic (Ctrl+I)</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              onClick={onUnderline}
              className="h-9 w-9"
              data-testid="button-underline"
            >
              <Underline className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Underline (Ctrl+U)</TooltipContent>
        </Tooltip>
      </div>

      <div className="flex gap-1 pr-2 border-r border-border">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              onClick={onMath}
              className="h-9 w-9"
              data-testid="button-math"
            >
              <Sigma className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Math Formula (Ctrl+M)</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              onClick={onImage}
              className="h-9 w-9"
              data-testid="button-image"
            >
              <Image className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Insert Image (Ctrl+K)</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              onClick={onTable}
              className="h-9 w-9"
              data-testid="button-table"
            >
              <Table className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Insert Table (Ctrl+T)</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              onClick={onMCQ}
              className="h-9 w-9"
              data-testid="button-mcq"
            >
              <List className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Multiple Choice Question</TooltipContent>
        </Tooltip>
      </div>

      <div className="flex gap-1 pr-2 border-r border-border">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              onClick={onAlignLeft}
              className="h-9 w-9"
              data-testid="button-align-left"
            >
              <AlignLeft className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Align Left</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              onClick={onAlignCenter}
              className="h-9 w-9"
              data-testid="button-align-center"
            >
              <AlignCenter className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Align Center</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              onClick={onAlignRight}
              className="h-9 w-9"
              data-testid="button-align-right"
            >
              <AlignRight className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Align Right</TooltipContent>
        </Tooltip>
      </div>

      <div className="flex gap-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              onClick={onUndo}
              className="h-9 w-9"
              data-testid="button-undo"
            >
              <Undo className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Undo (Ctrl+Z)</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              onClick={onRedo}
              className="h-9 w-9"
              data-testid="button-redo"
            >
              <Redo className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Redo (Ctrl+Y)</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
