import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

interface TableBuilderProps {
  open: boolean;
  onClose: () => void;
  onInsert: (tableData: {
    rows: number;
    cols: number;
    cells: string[][];
    hasBorder: boolean;
  }) => void;
}

export default function TableBuilder({ open, onClose, onInsert }: TableBuilderProps) {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [hasBorder, setHasBorder] = useState(true);
  const [cells, setCells] = useState<string[][]>([
    ['', '', ''],
    ['', '', ''],
    ['', '', ''],
  ]);

  const updateDimensions = (newRows: number, newCols: number) => {
    const newCells: string[][] = [];
    for (let i = 0; i < newRows; i++) {
      newCells[i] = [];
      for (let j = 0; j < newCols; j++) {
        newCells[i][j] = cells[i]?.[j] || '';
      }
    }
    setCells(newCells);
    setRows(newRows);
    setCols(newCols);
  };

  const updateCell = (row: number, col: number, value: string) => {
    const newCells = cells.map((r, i) =>
      r.map((c, j) => (i === row && j === col ? value : c))
    );
    setCells(newCells);
  };

  const handleInsert = () => {
    onInsert({ rows, cols, cells, hasBorder });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Insert Table</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="rows">Rows</Label>
              <Input
                id="rows"
                type="number"
                min="1"
                max="20"
                value={rows}
                onChange={(e) => updateDimensions(parseInt(e.target.value) || 1, cols)}
                data-testid="input-rows"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cols">Columns</Label>
              <Input
                id="cols"
                type="number"
                min="1"
                max="10"
                value={cols}
                onChange={(e) => updateDimensions(rows, parseInt(e.target.value) || 1)}
                data-testid="input-cols"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="border"
              checked={hasBorder}
              onCheckedChange={(checked) => setHasBorder(checked as boolean)}
              data-testid="checkbox-border"
            />
            <Label htmlFor="border" className="cursor-pointer">
              Show borders
            </Label>
          </div>

          <div className="border border-border rounded-md p-4 overflow-x-auto bg-card">
            <table className={`w-full ${hasBorder ? 'border-collapse' : ''}`}>
              <tbody>
                {cells.map((row, rowIdx) => (
                  <tr key={rowIdx}>
                    {row.map((cell, colIdx) => (
                      <td
                        key={colIdx}
                        className={hasBorder ? 'border border-border p-2' : 'p-2'}
                      >
                        <Input
                          value={cell}
                          onChange={(e) => updateCell(rowIdx, colIdx, e.target.value)}
                          placeholder={`Cell ${rowIdx + 1},${colIdx + 1}`}
                          className="min-w-[100px]"
                          data-testid={`input-cell-${rowIdx}-${colIdx}`}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} data-testid="button-cancel">
            Cancel
          </Button>
          <Button onClick={handleInsert} data-testid="button-insert">
            Insert Table
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
