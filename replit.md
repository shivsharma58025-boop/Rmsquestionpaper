# RMS Question Paper Generator

## Overview

The RMS Question Paper Generator is a production-ready web application designed for RMS High School teachers to create professionally formatted examination papers. The system enables educators to create question papers for 1000+ students with support for rich content including mathematical formulas, images, tables, and multiple-choice questions. The application operates entirely client-side, allowing offline functionality and instant performance.

**Core Purpose**: Transform the complex task of creating formatted examination papers from hours of manual work into a streamlined 5-minute process with professional print-ready output.

**Key Features**:
- Two distinct paper formats (Primary for Classes 1-5, Higher for advanced classes)
- Rich text editing with mathematical formula support (LaTeX/KaTeX)
- Image upload with resize/crop capabilities
- Table and MCQ builders
- Auto-save with revision history
- Template management for reusable paper structures
- PDF export with proper A4 formatting
- Real-time marks calculation and validation

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript using a component-based architecture
- **State Management**: React Context API with useReducer for complex editor state
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Shadcn/ui (Radix UI primitives) with Tailwind CSS styling
- **Design System**: "New York" variant of Shadcn with productivity-focused design inspired by Notion, Google Workspace, and Canva

**Key Architectural Decisions**:
- **Pure Client-Side**: No backend required - entire application runs in browser for offline capability and instant performance
- **Component Structure**: Modular components for each editing capability (math input, image upload, table builder, MCQ builder)
- **Rich Text Editing**: TipTap (built on ProseMirror) chosen over Quill for extensibility and better TypeScript support
- **Typography**: Dual font system - Inter for UI, Times New Roman for question paper preview to match academic formatting standards

### Data Layer

**Local Storage Strategy**: IndexedDB via Dexie.js for persistent client-side storage
- **Schema Design**:
  - `papers`: Stores question papers with draft/published states
  - `templates`: Reusable paper templates with metadata
  - `revisions`: Auto-save revision history for recovery
  - `assets`: Uploaded images stored as data URLs

**Data Model**:
- `QuestionPaper`: Top-level document with format (primary/higher), metadata, and sections
- `Section`: Organizational unit with label, title, marks distribution, and questions
- `Question`: Individual question with content blocks and marks
- `ContentBlock`: Polymorphic content type (text, image, table, math, MCQ, fill-blank)

**Rationale**: IndexedDB provides robust client-side storage with better performance and capacity than localStorage. Dexie.js adds TypeScript support and simplified API.

### Editor Architecture

**Three-Column Layout**:
1. **Left Sidebar (320px)**: Section manager with tree structure for navigation
2. **Center Canvas (flex-grow)**: Main editing area with content blocks
3. **Right Panel (50% toggle)**: Live preview with Times New Roman rendering

**Auto-Save System**:
- Debounced saves (500ms default) to prevent excessive writes
- Revision history with configurable retention
- Save status indicators (saved/saving/error)
- Content hashing to avoid redundant saves

### Content Editing Components

**Math Input**: KaTeX for LaTeX formula rendering
- Template-based input for common mathematical symbols
- Inline and block display modes
- Real-time preview to catch syntax errors

**Image Handling**:
- Canvas API for client-side resize/crop
- FileReader API for upload without server
- Aspect ratio locking for proportional scaling
- Alignment controls (left/center/right)

**Table Builder**:
- Dynamic row/column addition
- Border toggle
- Cell content editing
- Preview before insertion

**MCQ Builder**:
- Multiple option styles (a/b/c, i/ii/iii, 1/2/3)
- Dynamic option management (2-6 options)
- Question text with formatting

### PDF Export

**Technology**: html2pdf.js + jsPDF for client-side PDF generation
- A4 format with proper margins (15mm all sides)
- High-quality JPEG images (0.98 quality, 2x scale)
- Page break management to avoid splitting questions
- Progress callbacks for user feedback

**Export Pipeline**:
1. Generate HTML representation of paper
2. Apply Times New Roman and academic formatting
3. Convert to canvas via html2canvas
4. Generate PDF with jsPDF
5. Auto-download with meaningful filename

### Marks Calculation

**Real-Time Validation**:
- Bottom toolbar displays section-wise marks distribution
- Calculates total from section marks distributions
- Visual indicators for correct/incorrect totals
- Alerts for marks shortfall or excess

## External Dependencies

### UI Framework & Components
- **React 18+**: Core UI library
- **@radix-ui/***: Headless UI primitives (30+ components for dialogs, dropdowns, tooltips, etc.)
- **Tailwind CSS**: Utility-first styling with custom design tokens
- **Lucide React**: Icon library

### Rich Text & Content
- **@tiptap/react**: Extensible rich text editor with extensions for tables, images, alignment, and underline
- **KaTeX**: Mathematical formula rendering (faster than MathJax)
- **react-katex**: React wrapper for KaTeX

### Data & State
- **@tanstack/react-query**: Server state management (prepared for future backend integration)
- **Dexie.js**: IndexedDB wrapper (@neondatabase/serverless in dependencies but currently using IndexedDB)
- **react-hook-form + @hookform/resolvers**: Form state management with validation
- **uuid (v4)**: Unique identifier generation

### PDF Export
- **html2pdf.js**: HTML to PDF conversion
- **jsPDF**: PDF generation library

### Development & Build
- **Vite**: Build tool and dev server
- **TypeScript**: Type safety
- **Wouter**: Lightweight routing
- **Drizzle Kit**: Database toolkit (configured for PostgreSQL via @neondatabase/serverless - ready for future backend integration)

### Database Configuration
- **Current**: Pure client-side with IndexedDB
- **Prepared For**: PostgreSQL via Neon serverless with Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains TypeScript interfaces
- **Migration Ready**: `drizzle.config.ts` configured for future database migrations

**Note**: The application is architected to easily transition from client-side storage to server-side PostgreSQL database when scaling requirements demand multi-user collaboration or server-side persistence.