import { useEffect } from 'react';
import News from '../components/News';
import { initScrollAnimations } from '../animations';

interface NewsPageProps {
  onImageClick: (imageUrl: string, gallery?: string[]) => void;
}

function NewsPage({ onImageClick }: NewsPageProps) {
  useEffect(() => {
    const cleanup = initScrollAnimations();
    return cleanup;
  }, []);

  return (
    <>
      <News onImageClick={onImageClick} />
    </>
  );
}

export default NewsPage;
