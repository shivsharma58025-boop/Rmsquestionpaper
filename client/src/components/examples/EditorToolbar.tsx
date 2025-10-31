import EditorToolbar from '../EditorToolbar';

export default function EditorToolbarExample() {
  return (
    <div className="bg-background">
      <EditorToolbar
        onBold={() => console.log('Bold')}
        onItalic={() => console.log('Italic')}
        onUnderline={() => console.log('Underline')}
        onMath={() => console.log('Math')}
        onImage={() => console.log('Image')}
        onTable={() => console.log('Table')}
        onMCQ={() => console.log('MCQ')}
        onAlignLeft={() => console.log('Align Left')}
        onAlignCenter={() => console.log('Align Center')}
        onAlignRight={() => console.log('Align Right')}
        onUndo={() => console.log('Undo')}
        onRedo={() => console.log('Redo')}
      />
    </div>
  );
}
