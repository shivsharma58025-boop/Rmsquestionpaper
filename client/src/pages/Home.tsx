import { useState } from 'react';
import { useLocation } from 'wouter';
import FormatSelector from '@/components/FormatSelector';

export default function Home() {
  const [, setLocation] = useLocation();

  const handleSelectFormat = (format: 'primary' | 'higher') => {
    setLocation(`/editor?format=${format}`);
  };

  return <FormatSelector onSelectFormat={handleSelectFormat} />;
}
