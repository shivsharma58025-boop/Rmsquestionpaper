import FormatSelector from '../FormatSelector';

export default function FormatSelectorExample() {
  return (
    <FormatSelector
      onSelectFormat={(format) => console.log('Selected format:', format)}
    />
  );
}
