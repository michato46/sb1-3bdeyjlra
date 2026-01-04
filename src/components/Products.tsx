interface ProductsProps {
  onImageClick: (imageUrl: string, gallery?: string[]) => void;
}

function Products({ onImageClick }: ProductsProps) {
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
    },
    {
      title: 'Uzené kosti',
      image: '/images/dsc_3912.jpg'
    },
    {
      title: 'Škvarková pomazánka',
      image: '/images/img_1216.jpeg'
    }
  ];

  const allImages = products.map(p => p.image);

  return (
    <section id="vyrobky" className="section section-red">
      <div className="container">
        <h2 className="section-title reveal-up">Naše výrobky</h2>

        <div className="products-grid">
          {products.map((product, index) => (
            <div key={index} className="product-card reveal-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <img
                src={product.image}
                alt={product.title}
                className="clickable-image"
                onClick={() => onImageClick(product.image, allImages)}
              />
              <h3>{product.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
