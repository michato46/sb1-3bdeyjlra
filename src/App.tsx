import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import PageTransition from './components/PageTransition';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import NewsPage from './pages/NewsPage';
import OfferPage from './pages/OfferPage';
import ProductsPage from './pages/ProductsPage';
import ContactPage from './pages/ContactPage';
import ImageModal from './components/ImageModal';
import SnowEffect from './components/SnowEffect';

function App() {
  const [modalImage, setModalImage] = useState<string | null>(null);
  const [imageGallery, setImageGallery] = useState<string[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openImageModal = (imageUrl: string, gallery?: string[]) => {
    setModalImage(imageUrl);
    if (gallery && gallery.length > 1) {
      setImageGallery(gallery);
      setCurrentImageIndex(gallery.indexOf(imageUrl));
    } else {
      setImageGallery([]);
    }
  };

  const closeImageModal = () => {
    setModalImage(null);
    setImageGallery([]);
    setCurrentImageIndex(0);
  };

  const showPreviousImage = () => {
    if (imageGallery.length > 0) {
      const newIndex = currentImageIndex === 0 ? imageGallery.length - 1 : currentImageIndex - 1;
      setCurrentImageIndex(newIndex);
      setModalImage(imageGallery[newIndex]);
    }
  };

  const showNextImage = () => {
    if (imageGallery.length > 0) {
      const newIndex = currentImageIndex === imageGallery.length - 1 ? 0 : currentImageIndex + 1;
      setCurrentImageIndex(newIndex);
      setModalImage(imageGallery[newIndex]);
    }
  };

  return (
    <BrowserRouter>
      <SnowEffect />
      <Layout>
        <PageTransition>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/o-nas" element={<AboutPage onImageClick={openImageModal} />} />
            <Route path="/novinky" element={<NewsPage onImageClick={openImageModal} />} />
            <Route path="/nabidka" element={<OfferPage onImageClick={openImageModal} />} />
            <Route path="/vyrobky" element={<ProductsPage onImageClick={openImageModal} />} />
            <Route path="/kontakt" element={<ContactPage />} />
          </Routes>
        </PageTransition>

        {modalImage && (
          <ImageModal
            imageUrl={modalImage}
            onClose={closeImageModal}
            onPrevious={imageGallery.length > 1 ? showPreviousImage : undefined}
            onNext={imageGallery.length > 1 ? showNextImage : undefined}
            hasMultiple={imageGallery.length > 1}
          />
        )}
      </Layout>
    </BrowserRouter>
  );
}

export default App;
