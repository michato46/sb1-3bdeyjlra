import { useEffect } from 'react';
import Offer from '../components/Offer';
import { initScrollAnimations } from '../animations';

interface OfferPageProps {
  onImageClick: (imageUrl: string, gallery?: string[]) => void;
}

function OfferPage({ onImageClick }: OfferPageProps) {
  useEffect(() => {
    const cleanup = initScrollAnimations();
    return cleanup;
  }, []);

  return (
    <>
      <Offer onImageClick={onImageClick} />
    </>
  );
}

export default OfferPage;
