import html2pdf from 'html2pdf.js';
import { QuestionPaper } from '@shared/schema';

export interface PDFExportOptions {
  filename?: string;
  onProgress?: (progress: number) => void;
  onError?: (error: Error) => void;
}

export async function exportToPDF(
  paper: QuestionPaper,
  options: PDFExportOptions = {}
): Promise<void> {
  const {
    filename = `${paper.metadata.subject || 'question-paper'}-${paper.metadata.class || 'untitled'}.pdf`,
    onProgress,
    onError,
  } = options;

  try {
    onProgress?.(10);

    const element = document.createElement('div');
    element.innerHTML = generatePaperHTML(paper);
    element.style.cssText = `
      font-family: 'Times New Roman', serif;
      padding: 40px;
      background: white;
      width: 210mm;
    `;

    onProgress?.(30);

    const opt = {
      margin: [15, 15, 15, 15] as [number, number, number, number],
      filename,
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true,
        letterRendering: true,
      },
      jsPDF: { 
        unit: 'mm', 
        format: 'a4', 
        orientation: 'portrait',
      },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
    };

    onProgress?.(50);

    await html2pdf().set(opt).from(element).save();

    onProgress?.(100);
  } catch (error) {
    const err = error instanceof Error ? error : new Error('PDF export failed');
    onError?.(err);
    throw err;
  }
}

function generatePaperHTML(paper: QuestionPaper): string {
  const isPrimary = paper.format === 'primary';
  
  let html = '<div style="max-width: 180mm; margin: 0 auto;">';

  if (isPrimary) {
    html += `
      <div style="text-center;">
        <h1 style="font-size: 18pt; font-weight: bold; text-transform: uppercase; margin-bottom: 8px;">
          ${paper.metadata.schoolName}
        </h1>
        ${paper.metadata.location ? `<p style="font-size: 12pt; margin-bottom: 8px;">${paper.metadata.location}</p>` : ''}
        <p style="font-size: 12pt; font-weight: 600; margin-bottom: 4px;">${paper.metadata.term}</p>
        <p style="font-size: 12pt; margin-bottom: 12px;">Session: ${paper.metadata.session}</p>
        
        <div style="display: flex; justify-content: space-between; font-size: 10pt; border-top: 1px solid black; border-bottom: 1px solid black; padding: 8px 0; margin: 12px 0;">
          <span>Subject: ${paper.metadata.subject}</span>
          <span>Class: ${paper.metadata.class}</span>
          <span>Time: ${paper.metadata.duration}</span>
          <span>F.M: ${paper.metadata.fullMarks}</span>
        </div>

        ${paper.metadata.studentFields ? `
          <div style="text-align: left; font-size: 10pt; margin: 12px 0;">
            <div style="display: flex; gap: 16px;">
              <span>Name: __________________</span>
              <span>Sec: ____</span>
              <span>Roll No: ____</span>
              <span>Inv. Sign: ____</span>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  } else {
    html += `
      <div style="text-align: center;">
        <h1 style="font-size: 18pt; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px;">
          ${paper.metadata.schoolName}
        </h1>
        <p style="font-size: 12pt; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px;">
          ${paper.metadata.location}
        </p>
        <p style="font-size: 12pt; font-weight: 600; margin-bottom: 4px;">
          ${paper.metadata.term} (${paper.metadata.session})
        </p>
        <p style="font-size: 12pt; margin-bottom: 4px;">Subject: ${paper.metadata.subject}</p>
        <p style="font-size: 12pt; margin-bottom: 12px;">Class: ${paper.metadata.class}</p>
        
        <div style="display: flex; justify-content: space-between; font-size: 10pt; border-top: 1px solid black; border-bottom: 1px solid black; padding: 8px 0; margin: 12px 0;">
          <span>Maximum Marks: ${paper.metadata.fullMarks}</span>
          <span>Time allowed: ${paper.metadata.duration}</span>
        </div>

        ${paper.metadata.instructions ? `
          <div style="text-align: left; font-size: 10pt; font-style: italic; margin: 12px 0; white-space: pre-wrap;">
            ${paper.metadata.instructions}
          </div>
        ` : ''}
      </div>
    `;
  }

  html += '<div style="margin-top: 24px;">';

  paper.sections.forEach((section, idx) => {
    html += `
      <div style="margin-bottom: 20px; page-break-inside: avoid;">
        <div style="font-weight: bold; font-size: 12pt; margin-bottom: 8px;">
          ${isPrimary 
            ? `${section.label}. ${section.title}`
            : `SECTION ${section.label} (${section.marksDistribution.totalMarks} MARKS)`
          }
        </div>

        ${section.instruction ? `
          <p style="font-size: 10pt; font-style: italic; margin-bottom: 12px;">${section.instruction}</p>
        ` : ''}

        <div>
          ${section.questions.map((question, qIdx) => `
            <div style="margin-bottom: 12px; display: flex; gap: 8px;">
              <span style="font-weight: 500;">${qIdx + 1}.</span>
              <div style="flex: 1;">
                ${renderQuestionContent(question)}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  });

  html += '</div></div>';

  return html;
}

function renderQuestionContent(question: any): string {
  if (!question.content || question.content.length === 0) {
    return '<span style="color: #999;">[Question content]</span>';
  }

  return question.content.map((block: any) => {
    switch (block.type) {
      case 'text':
        return block.data.html || block.data.text || '';
      case 'math':
        return `<span style="font-family: serif;">${block.data.latex}</span>`;
      case 'image':
        return `<img src="${block.data.src}" style="max-width: 100%; height: auto; margin: 8px 0;" />`;
      case 'table':
        return renderTable(block.data);
      case 'mcq':
        return renderMCQ(block.data);
      default:
        return '';
    }
  }).join('');
}

function renderTable(data: any): string {
  const { cells, hasBorder } = data;
  const borderStyle = hasBorder ? 'border: 1px solid black;' : '';
  
  let html = `<table style="width: 100%; ${borderStyle} border-collapse: collapse; margin: 8px 0;">`;
  
  cells.forEach((row: string[]) => {
    html += '<tr>';
    row.forEach((cell: string) => {
      html += `<td style="${borderStyle} padding: 4px;">${cell}</td>`;
    });
    html += '</tr>';
  });
  
  html += '</table>';
  return html;
}

function renderMCQ(data: any): string {
  const { question, options } = data;
  
  let html = `<div style="margin: 8px 0;">${question}</div>`;
  html += '<div style="margin-left: 16px;">';
  
  options.forEach((option: any) => {
    html += `<div style="margin: 4px 0;">${option.label} ${option.text}</div>`;
  });
  
  html += '</div>';
  return html;
}
