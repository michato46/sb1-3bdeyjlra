interface NewsProps {
  onImageClick: (imageUrl: string, gallery?: string[]) => void;
}

function News({ onImageClick }: NewsProps) {
  const newsItems = [
    {
      image: '/images/red_modern_food_new_menu_promotion_instagram_post.png',
      alt: 'Škvarková pomazánka',
      title: 'Škvarková pomazánka'
    },
    {
      image: '/images/cerstve_klobasy.jpg',
      alt: 'Čerstvé klobásy',
      title: 'Čerstvě vyuzené klobásy'
    },
    {
      image: '/images/hovezi_balicky.png',
      alt: 'Hovězí balíčky',
      title: 'Hovězí balíčky'
    }
  ];

  const allImages = newsItems.map(item => item.image);

  return (
    <section id="novinky" className="section section-red">
      <div className="container">
        <h2 className="section-title reveal-up">Novinky</h2>
        <div className="news-grid">
          {newsItems.map((item, index) => (
            <div key={index} className={`news-card reveal-up`} style={{ animationDelay: `${index * 0.1}s` }}>
              <img
                src={item.image}
                alt={item.alt}
                className="clickable-image"
                onClick={() => onImageClick(item.image, allImages)}
              />
              {item.title && (
                <h3 className="news-title">{item.title}</h3>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default News;
