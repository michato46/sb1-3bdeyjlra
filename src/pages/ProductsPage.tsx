import { useEffect } from 'react';
import Products from '../components/Products';
import { initScrollAnimations } from '../animations';

interface ProductsPageProps {
  onImageClick: (imageUrl: string, gallery?: string[]) => void;
}

function ProductsPage({ onImageClick }: ProductsPageProps) {
  useEffect(() => {
    const cleanup = initScrollAnimations();
    return cleanup;
  }, []);

  return (
    <>
      <Products onImageClick={onImageClick} />
    </>
  );
}

export default ProductsPage;
