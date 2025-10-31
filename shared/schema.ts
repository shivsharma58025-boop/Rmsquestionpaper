import { z } from "zod";

export interface QuestionPaper {
  id: string;
  format: 'primary' | 'higher';
  metadata: {
    schoolName: string;
    location: string;
    term: string;
    session: string;
    subject: string;
    class: string;
    duration: string;
    fullMarks: number;
    studentFields?: boolean;
    instructions?: string;
  };
  sections: Section[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Section {
  id: string;
  label: string;
  title: string;
  instruction?: string;
  marksDistribution: {
    perQuestion: number;
    totalQuestions: number;
    totalMarks: number;
  };
  questions: Question[];
}

export interface Question {
  id: string;
  number: string;
  content: ContentBlock[];
  marks?: number;
}

export interface ContentBlock {
  id: string;
  type: 'text' | 'image' | 'table' | 'math' | 'mcq' | 'fillblank';
  data: any;
  style?: {
    alignment?: 'left' | 'center' | 'right';
    spacing?: { top: number; bottom: number };
  };
}

export interface TextBlock extends ContentBlock {
  type: 'text';
  data: {
    html: string;
    formatting: string[];
  };
}

export interface ImageBlock extends ContentBlock {
  type: 'image';
  data: {
    src: string;
    width: number;
    height: number;
    caption?: string;
    layout: 'inline' | 'block' | 'grid';
    gridPosition?: { row: number; col: number };
  };
}

export interface MathBlock extends ContentBlock {
  type: 'math';
  data: {
    latex: string;
    displayMode: 'inline' | 'block';
  };
}

export interface TableBlock extends ContentBlock {
  type: 'table';
  data: {
    rows: number;
    cols: number;
    cells: string[][];
    hasBorder: boolean;
    fillableCells?: boolean[];
  };
}

export interface MCQBlock extends ContentBlock {
  type: 'mcq';
  data: {
    question: string;
    options: Array<{
      label: string;
      text: string;
    }>;
  };
}

export interface Template {
  id: string;
  name: string;
  format: 'primary' | 'higher';
  metadata: QuestionPaper['metadata'];
  sections: Section[];
  createdAt: Date;
}

export const questionPaperSchema = z.object({
  id: z.string(),
  format: z.enum(['primary', 'higher']),
  metadata: z.object({
    schoolName: z.string(),
    location: z.string(),
    term: z.string(),
    session: z.string(),
    subject: z.string(),
    class: z.string(),
    duration: z.string(),
    fullMarks: z.number(),
    studentFields: z.boolean().optional(),
    instructions: z.string().optional(),
  }),
  sections: z.array(z.any()),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type InsertQuestionPaper = Omit<QuestionPaper, 'id' | 'createdAt' | 'updatedAt'>;
