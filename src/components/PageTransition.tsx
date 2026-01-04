import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface PageTransitionProps {
  children: React.ReactNode;
}

function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    setIsTransitioning(true);

    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      {isTransitioning && (
        <div className="page-transition-overlay">
          <div className="logo-container">
            <img
              src="/images/jatky_tresov_cedule_nahled.jpg"
              alt="Jatky Třesov"
              className="transition-logo"
            />
          </div>
        </div>
      )}
      <div className={isTransitioning ? 'page-content-hidden' : 'page-content-visible'}>
        {children}
      </div>
    </>
  );
}

export default PageTransition;
