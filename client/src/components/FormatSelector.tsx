import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, Backpack } from "lucide-react";

interface FormatSelectorProps {
  onSelectFormat: (format: 'primary' | 'higher') => void;
}

export default function FormatSelector({ onSelectFormat }: FormatSelectorProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-8">
      <div className="w-full max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-semibold mb-3 text-foreground" data-testid="text-title">
            RMS Question Paper Generator
          </h1>
          <p className="text-muted-foreground text-base">
            Create professional examination papers in minutes
          </p>
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-medium mb-6 text-center text-foreground">
            Select Format
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card
              className="hover-elevate active-elevate-2 cursor-pointer transition-all overflow-visible"
              onClick={() => onSelectFormat('primary')}
              data-testid="card-format-primary"
            >
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Backpack className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <CardTitle className="text-xl">Primary</CardTitle>
                <CardDescription>Classes 1-5</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>• Simple, child-friendly format</p>
                  <p>• Student information fields</p>
                  <p>• Clear section headings</p>
                  <p>• Visual question types</p>
                </div>
                <Button
                  className="w-full mt-6"
                  variant="outline"
                  data-testid="button-select-primary"
                >
                  Select Primary Format
                </Button>
              </CardContent>
            </Card>

            <Card
              className="hover-elevate active-elevate-2 cursor-pointer transition-all overflow-visible"
              onClick={() => onSelectFormat('higher')}
              data-testid="card-format-higher"
            >
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <GraduationCap className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <CardTitle className="text-xl">Higher</CardTitle>
                <CardDescription>Classes 6-12</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>• Professional format</p>
                  <p>• Detailed instructions section</p>
                  <p>• Multiple sections (A, B, etc.)</p>
                  <p>• Advanced question types</p>
                </div>
                <Button
                  className="w-full mt-6"
                  variant="outline"
                  data-testid="button-select-higher"
                >
                  Select Higher Format
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <Button
            variant="ghost"
            data-testid="button-load-saved"
          >
            Load Saved Paper
          </Button>
          <Button
            variant="ghost"
            data-testid="button-use-template"
          >
            Use Template
          </Button>
        </div>
      </div>
    </div>
  );
}
