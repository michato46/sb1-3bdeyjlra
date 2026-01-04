import { useEffect } from 'react';
import About from '../components/About';
import { initScrollAnimations } from '../animations';

interface AboutPageProps {
  onImageClick: (imageUrl: string) => void;
}

function AboutPage({ onImageClick }: AboutPageProps) {
  useEffect(() => {
    const cleanup = initScrollAnimations();
    return cleanup;
  }, []);

  return (
    <>
      <About onImageClick={onImageClick} />
    </>
  );
}

export default AboutPage;
