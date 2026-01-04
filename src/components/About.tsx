interface AboutProps {
  onImageClick: (imageUrl: string) => void;
}

function About({ onImageClick }: AboutProps) {
  const imageUrl = '/images/img_0983.jpeg';

  return (
    <section id="o-nas" className="section section-light">
      <div className="container">
        <h2 className="section-title reveal-up">O nás</h2>
        <div className="about-wrapper">
          <div className="about-content reveal-left">
            <p className="about-text">
              Jsme mladá rodinná firma zaměřující se na porážení zvířat a prodej čerstvého masa z jatek.
              Dále vyrábíme tradiční domácí uzeniny a salámy.
            </p>
            <p className="about-text">
              Nabízíme kvalitní maso z našeho rodinného chovu za příznivé ceny. Pro nákup masa je potřeba
              si domluvit termín předem.
            </p>
            <p className="about-text">
              Naše jatky najdete nad obcí Třesov na silnici z Náměště nad Oslavou.
            </p>
          </div>
          <div className="about-image reveal-right">
            <img
              src={imageUrl}
              alt="Jatky Třesov"
              className="clickable-image"
              onClick={() => onImageClick(imageUrl)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
