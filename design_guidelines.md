# RMS Question Paper Generator - Design Guidelines

## Design Approach
**System**: Productivity-focused design inspired by Notion's editor clarity, Google Workspace's professional aesthetics, and Canva's intuitive content creation interface. This is an information-dense educational tool requiring extreme clarity, hierarchical organization, and zero cognitive friction.

## Typography System

**Primary Font**: Inter (via Google Fonts CDN)
- Headers: 600 weight
- Body: 400 weight  
- UI labels: 500 weight

**Secondary Font**: JetBrains Mono (for code/formula display)
- Weight: 400

**Type Scale**:
- Page Title: text-2xl (24px)
- Section Headers: text-xl (20px)
- Card Headers: text-lg (18px)
- Body Text: text-base (16px)
- UI Labels: text-sm (14px)
- Helper Text: text-xs (12px)

**Critical Rule**: In the live preview panel, use Times New Roman for rendered question papers to match traditional academic formatting.

## Spacing System

**Core Units**: Tailwind's 4, 8, 12, 16, 24, 32, 48 (translate to rem: 1, 2, 3, 4, 6, 8, 12)

**Application**:
- Component padding: p-4, p-6, p-8
- Section margins: mb-8, mb-12, mb-16
- Card spacing: gap-4, gap-6
- Button padding: px-6 py-3 (for primary), px-4 py-2 (for secondary)
- Form field spacing: space-y-4
- Sidebar width: 320px (w-80)
- Toolbar height: 56px (h-14)

## Layout Architecture

### Main Editor Layout (Three-Column)
```
[Left Sidebar: 320px] [Editor Canvas: Flex-grow] [Preview Panel: 50% on toggle]
```

**Left Sidebar**:
- Fixed width 320px
- Sections list with tree structure
- Sticky position for scroll persistence
- Border separator (border-r)

**Editor Canvas**:
- Flexible center area (flex-1)
- Max-width constraint: max-w-4xl mx-auto for readability
- Generous padding: px-12 py-8

**Preview Panel**:
- Slide-in from right
- 50% width when active (w-1/2)
- A4 paper aspect ratio visualization
- Shadow to indicate elevation

### Landing Screen
- Centered layout with max-w-5xl
- Two-column format selector with large, touchable cards
- Cards: Minimum 280px width, 320px height with hover lift effect
- Saved papers list below: Card grid (grid-cols-2 lg:grid-cols-3)

## Component Library

### Format Selection Cards
- Large prominent cards with preview thumbnail
- Icon at top (graduation cap for Higher, backpack for Primary)
- Title: text-xl font-semibold
- Description: text-sm
- Hover state: lift with shadow enhancement (hover:shadow-xl hover:-translate-y-1)

### Header Builder Panel
- Contained in card with rounded corners (rounded-lg)
- Form grid layout: grid-cols-2 gap-4
- Input fields with clear labels above
- Underlined text inputs for school name (mimicking paper format)

### Section Manager (Left Sidebar)
- Collapsible tree structure with indent levels (pl-4, pl-8 for nesting)
- Section items with hover background
- Action icons on right side (16px size, lucide-react icons)
- Add Section button: Full-width, subtle border, centered icon+text

### Question Editor Toolbar
- Sticky top toolbar (sticky top-0 z-10)
- Height: 56px
- Button groups with separators (border-r between groups)
- Icon buttons: 40x40px touch targets
- Tooltips on hover for all actions

### Rich Text Editor (TipTap)
- Clean white canvas appearance
- Minimum height: 200px
- Border on focus only
- Placeholder text in muted tone
- Formatting visible in content (bold shows as bold, etc.)

### Modal Dialogs
- Centered overlay with backdrop blur
- Modal container: max-w-2xl for standard, max-w-4xl for image/table editors
- Close button: top-right absolute position
- Action buttons: Bottom-right alignment (flex justify-end gap-3)

### Math Formula Input
- Two-pane layout: LaTeX input (left) | Live preview (right)
- Template button grid: 4 columns, 40x40px buttons
- Common symbols easily accessible
- Real-time KaTeX rendering

### Image Upload Zone
- Dashed border dropzone
- 200px minimum height
- Icon + text centered
- After upload: Preview card with controls overlay
- Dimension inputs with lock ratio toggle
- Alignment buttons: Left/Center/Right as icon trio

### Table Builder
- Row/column input steppers (number inputs with +/- buttons)
- Live table preview below inputs
- Cell editing: Click-to-edit with focus ring
- Border/fillable cell toggles as clear checkboxes

### Marks Calculator Bar
- Sticky bottom bar (fixed bottom-0)
- Height: 64px
- Left-aligned section totals | Right-aligned grand total
- Warning indicators (⚠️) with yellow accent for discrepancies
- Success checkmarks (✓) with green accent

### Template Cards
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Card height: ~180px
- Template name prominent
- Metadata (date, subject, class) in smaller text
- Action buttons: Load (primary) and Delete (danger, secondary)

## Interaction Patterns

### Button Hierarchy
**Primary Actions**: Filled button with shadow, semibold text, px-6 py-3
**Secondary Actions**: Outlined button, medium text, px-4 py-2  
**Tertiary Actions**: Ghost button (text only), padding minimal

### Form Inputs
- Height: 40px (h-10)
- Rounded: rounded-md
- Border: 1px solid
- Focus ring with offset
- Labels: text-sm font-medium mb-2

### Drag & Drop
- Draggable items show grab cursor
- Drag handle icon visible on hover
- Drop zones highlight with dashed border animation
- Smooth reordering with CSS transitions

### Split-Screen Toggle
- Button in top-right toolbar
- Smooth width transition (transition-all duration-300)
- Preview panel slides in with content fade-in

### Toast Notifications
- Bottom-right position (fixed bottom-4 right-4)
- Auto-dismiss after 3 seconds
- Success: checkmark icon | Error: X icon | Info: i icon
- Max-width: 320px

### Keyboard Shortcuts
- Visual hint on button hover showing shortcut (text-xs)
- Shortcut overlay: Press "?" to show all shortcuts modal

## Responsive Breakpoints

**Desktop-first approach** (this is a desktop tool):
- Primary: 1920px × 1080px (Full HD)
- Minimum: 1366px × 768px
- Tablet mode (1024px): Single column, hide preview by default
- Mobile (768px): Not fully supported, show warning message

## Accessibility Standards

- All interactive elements: Minimum 44x44px touch targets
- Focus indicators: 2px solid ring with offset
- ARIA labels on icon-only buttons
- Semantic HTML (nav, main, aside, section)
- Skip navigation link for keyboard users
- Form validation with clear error messages below inputs

## Print/PDF Styling

**Preview Rendering**:
- A4 dimensions: 210mm × 297mm (794px × 1123px at 96dpi)
- Page margins: 20mm top/bottom, 15mm left/right
- Times New Roman 12pt for body
- Header information: 14pt bold centered
- Page break avoidance for questions (CSS: break-inside: avoid)
- Watermark "PREVIEW" in light gray diagonal

## Special Elements

### Question Number Display
- Circular badge for Primary format
- Simple prefix for Higher format (e.g., "1.", "a.", "i.")
- Alignment: Top-aligned with question content

### Section Headers
- Full-width banner style for Primary
- Inline bold text for Higher
- Marks notation on the right (e.g., "[1×10=10]")

### MCQ Options Layout
- Vertical stacking (default)
- Optional two-column for space efficiency (grid-cols-2)
- Option labels clearly distinguished (bold or filled circle)

### Fillable Underlines
- Solid line: 100px width minimum
- Positioned inline with surrounding text
- Dotted style for fill-in-the-blank tables

## Performance Considerations

- Virtualized section list for 50+ sections
- Image optimization: Canvas resize before storage
- Debounced auto-save (300ms delay)
- Lazy load preview panel content
- IndexedDB chunked storage for large papers