import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function ProductSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const products = [
    {
      title: 'Salámy',
      image: '/images/dsc_3918.jpg'
    },
    {
      title: 'Třesovská klobása',
      image: '/images/dsc_3917.jpg'
    },
    {
      title: 'Hovězí i vepřové maso',
      image: '/images/dsc_3905.jpg'
    },
    {
      title: 'Tenké párky',
      image: '/images/dsc_3922.jpg'
    },
    {
      title: 'Porcované maso',
      image: '/images/dsc_3905.jpg'
    },
    {
      title: 'Hovězí balíčky',
      image: '/images/dsc_3930.jpg'
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % products.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, products.length]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  return (
    <section className="slideshow-section">
      <div className="container">
        <h2 className="slideshow-title">Naše výrobky</h2>

        <div className="slideshow-container">
          <button
            className="slideshow-button slideshow-button-prev"
            onClick={goToPrevious}
            aria-label="Předchozí"
          >
            <ChevronLeft size={32} />
          </button>

          <div className="slideshow-content">
            {products.map((product, index) => (
              <div
                key={index}
                className={`slideshow-slide ${
                  index === currentIndex ? 'active' : ''
                } ${
                  index === (currentIndex - 1 + products.length) % products.length ? 'prev' : ''
                } ${
                  index === (currentIndex + 1) % products.length ? 'next' : ''
                }`}
              >
                <img src={product.image} alt={product.title} />
                <div className="slideshow-caption">
                  <h3>{product.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <button
            className="slideshow-button slideshow-button-next"
            onClick={goToNext}
            aria-label="Další"
          >
            <ChevronRight size={32} />
          </button>

          <div className="slideshow-dots">
            {products.map((_, index) => (
              <button
                key={index}
                className={`slideshow-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Přejít na snímek ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductSlideshow;
