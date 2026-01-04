interface OfferProps {
  onImageClick: (imageUrl: string, gallery?: string[]) => void;
}

function Offer({ onImageClick }: OfferProps) {
  const offers = [
    {
      title: 'Hovězí balíčky',
      description: 'Nabízíme balíčky čerstvého hovězího masa v hmotnostech 5kg a 10kg.',
      images: [
        '/images/dsc_3929.jpg',
        '/images/dsc_3928.jpg',
        '/images/dsc_3930.jpg',
        '/images/navrh_bez_nazvu.png'
      ]
    },
    {
      title: 'Porážka zvířat',
      description: 'Provádíme profesionální porážku skotu, prasat a ovcí pod veterinárním dohledem.',
      images: ['/images/dsc_3907.jpg']
    },
    {
      title: 'Prase na gril',
      description: 'Celá prasata připravená na grilování. Možnost úpravy podle požadavků.',
      images: []
    },
    {
      title: 'Uzené maso a kosti',
      description: 'Tradiční uzené maso a kosti připravené podle starých receptů.',
      images: [
        '/images/dsc_3914.jpg',
        '/images/dsc_3924.jpg'
      ]
    },
    {
      title: 'Bourání masa',
      description: 'Profesionální rozpitvání masa podle vašich požadavků.',
      images: [
        '/images/dsc_3902.jpg',
        '/images/dsc_3926.jpg'
      ]
    },
    {
      title: 'Tradiční domácí uzeniny z Vysočiny',
      description: 'Vysočinská regionální specialita, šunka, jelita, jitrnice a tlačenka.',
      images: ['/images/cerstve_klobasy.jpg']
    }
  ];

  return (
    <section id="nabidka" className="section section-light">
      <div className="container">
        <h2 className="section-title reveal-up">Naše nabídka</h2>
        <div className="offer-sections">
          {offers.map((offer, index) => (
            <div key={index} className={`offer-section ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}>
              <h3>{offer.title}</h3>
              <p>{offer.description}</p>
              {offer.images.length > 0 && (
                <div className={`offer-images ${offer.images.length > 2 ? 'multi-row' : ''}`}>
                  {offer.images.map((img, imgIndex) => (
                    <img
                      key={imgIndex}
                      src={img}
                      alt={`${offer.title} ${imgIndex + 1}`}
                      className="clickable-image"
                      onClick={() => onImageClick(img, offer.images)}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Offer;
