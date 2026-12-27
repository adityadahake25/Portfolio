import { useState } from 'react';

// Large screenshot with thumbnails. Click the large one to open it full size.
export default function Gallery({ images, name }) {
  const [index, setIndex] = useState(0);
  const current = images[index];
  return (
    <figure className="gallery">
      <a className="shot" href={current.src} target="_blank" rel="noreferrer">
        <img src={current.src} alt={`${name}: ${current.caption}`} />
      </a>
      <figcaption>{current.caption}. Select the image to open it full size.</figcaption>
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((img, i) => (
            <button key={img.src} onClick={() => setIndex(i)} aria-pressed={i === index} aria-label={img.caption}>
              <img src={img.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
