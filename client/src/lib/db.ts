import Dexie, { Table } from 'dexie';
import { QuestionPaper, Section, Question, Template } from '@shared/schema';

export interface StoredPaper extends Omit<QuestionPaper, 'createdAt' | 'updatedAt'> {
  createdAt: number;
  updatedAt: number;
  isDraft: boolean;
  lastSyncedAt?: number;
}

export interface StoredTemplate extends Omit<Template, 'createdAt'> {
  createdAt: number;
}

export interface AutoSaveRevision {
  id?: number;
  paperId: string;
  content: QuestionPaper;
  timestamp: number;
}

export interface UploadedAsset {
  id?: number;
  filename: string;
  dataUrl: string;
  mimeType: string;
  size: number;
  uploadedAt: number;
}

class QuestionPaperDB extends Dexie {
  papers!: Table<StoredPaper, string>;
  templates!: Table<StoredTemplate, string>;
  revisions!: Table<AutoSaveRevision, number>;
  assets!: Table<UploadedAsset, number>;

  constructor() {
    super('RMSQuestionPaperDB');
    
    this.version(1).stores({
      papers: 'id, format, isDraft, updatedAt',
      templates: 'id, format, name, createdAt',
      revisions: '++id, paperId, timestamp',
      assets: '++id, filename, uploadedAt',
    });
  }

  async savePaper(paper: QuestionPaper, isDraft = false): Promise<void> {
    const storedPaper: StoredPaper = {
      ...paper,
      createdAt: paper.createdAt.getTime(),
      updatedAt: Date.now(),
      isDraft,
      lastSyncedAt: Date.now(),
    };
    await this.papers.put(storedPaper);
  }

  async getPaper(id: string): Promise<QuestionPaper | undefined> {
    const stored = await this.papers.get(id);
    if (!stored) return undefined;

    return {
      ...stored,
      createdAt: new Date(stored.createdAt),
      updatedAt: new Date(stored.updatedAt),
    };
  }

  async getAllPapers(): Promise<QuestionPaper[]> {
    const stored = await this.papers.where('isDraft').equals(0).toArray();
    return stored.map(s => ({
      ...s,
      createdAt: new Date(s.createdAt),
      updatedAt: new Date(s.updatedAt),
    }));
  }

  async getDrafts(): Promise<QuestionPaper[]> {
    const stored = await this.papers.where('isDraft').equals(1).toArray();
    return stored.map(s => ({
      ...s,
      createdAt: new Date(s.createdAt),
      updatedAt: new Date(s.updatedAt),
    }));
  }

  async deletePaper(id: string): Promise<void> {
    await this.papers.delete(id);
    await this.revisions.where('paperId').equals(id).delete();
  }

  async saveRevision(paperId: string, paper: QuestionPaper): Promise<void> {
    await this.revisions.add({
      paperId,
      content: paper,
      timestamp: Date.now(),
    });

    const revisions = await this.revisions
      .where('paperId')
      .equals(paperId)
      .sortBy('timestamp');

    if (revisions.length > 50) {
      const toDelete = revisions.slice(0, revisions.length - 50);
      await Promise.all(toDelete.map(r => r.id && this.revisions.delete(r.id)));
    }
  }

  async getLatestRevision(paperId: string): Promise<QuestionPaper | undefined> {
    const revisions = await this.revisions
      .where('paperId')
      .equals(paperId)
      .reverse()
      .sortBy('timestamp');

    return revisions[0]?.content;
  }

  async getRevisionHistory(paperId: string, limit = 10): Promise<AutoSaveRevision[]> {
    return await this.revisions
      .where('paperId')
      .equals(paperId)
      .reverse()
      .limit(limit)
      .toArray();
  }

  async saveTemplate(template: Template): Promise<void> {
    const storedTemplate: StoredTemplate = {
      ...template,
      createdAt: template.createdAt.getTime(),
    };
    await this.templates.put(storedTemplate);
  }

  async getTemplate(id: string): Promise<Template | undefined> {
    const stored = await this.templates.get(id);
    if (!stored) return undefined;

    return {
      ...stored,
      createdAt: new Date(stored.createdAt),
    };
  }

  async getAllTemplates(): Promise<Template[]> {
    const stored = await this.templates.toArray();
    return stored.map(s => ({
      ...s,
      createdAt: new Date(s.createdAt),
    }));
  }

  async deleteTemplate(id: string): Promise<void> {
    await this.templates.delete(id);
  }

  async saveAsset(file: File): Promise<number> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const id = await this.assets.add({
          filename: file.name,
          dataUrl: e.target?.result as string,
          mimeType: file.type,
          size: file.size,
          uploadedAt: Date.now(),
        });
        resolve(id);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async getAsset(id: number): Promise<UploadedAsset | undefined> {
    return await this.assets.get(id);
  }

  async clearOldRevisions(daysOld = 30): Promise<void> {
    const cutoff = Date.now() - daysOld * 24 * 60 * 60 * 1000;
    await this.revisions.where('timestamp').below(cutoff).delete();
  }
}

export const db = new QuestionPaperDB();

export async function initializeDB(): Promise<void> {
  try {
    await db.open();
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Failed to initialize database:', error);
    throw error;
  }
}
