import { useState, useEffect, useRef } from 'react';
import Skeleton from './Skeleton';
import { img } from '../../data/images';

const FALLBACK = img.hero.bg;

export default function LazyImage({ src, alt, className = '', imgClassName = '' }) {
  const [loaded, setLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src);
  const imgRef = useRef(null);

  useEffect(() => {
    setLoaded(false);
    setCurrentSrc(src);
  }, [src]);

  useEffect(() => {
    const el = imgRef.current;
    if (el?.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [currentSrc]);

  const handleError = () => {
    if (currentSrc !== FALLBACK) {
      setCurrentSrc(FALLBACK);
      setLoaded(false);
    } else {
      setLoaded(true);
    }
  };

  return (
    <div className={`relative overflow-hidden bg-luxury-muted/30 min-h-[120px] ${className}`}>
      {!loaded && <Skeleton className="absolute inset-0 z-0" />}
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
