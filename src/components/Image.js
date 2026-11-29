import React, { useRef, useState } from 'react';
import cityPhoto from '../assets/lviv.jpg';

function Image() {
  const [images, setImages] = useState([{ id: 0, width: 700 }]);
  const nextId = useRef(1);

  const addImage = () => {
    const image = { id: nextId.current++, width: 700 };
    setImages((previous) => [...previous, image]);
  };

  const resizeLast = (step) => {
    setImages((previous) => {
      if (previous.length === 0) return previous;
      const last = previous[previous.length - 1];
      const width = Math.min(1100, Math.max(150, last.width + step));
      return [...previous.slice(0, -1), { ...last, width }];
    });
  };

  return (
    <section aria-label="Керування зображенням Львова">
      <div id="image-container">
        {images.map((image) => (
          <a key={image.id} href="https://lviv.travel/ua/city-card"
            target="_blank" rel="noopener noreferrer">
            <img src={cityPhoto} alt="Пам’ятник леву у Львові"
              className="city-image" width={image.width} />
          </a>
        ))}
      </div>
      <div className="controls">
        <button type="button" onClick={addImage}>Додати</button>
        <button type="button" onClick={() => resizeLast(50)}>
          Збільшити
        </button>
        <button type="button" onClick={() => resizeLast(-50)}>
          Зменшити
        </button>
        <button type="button"
          onClick={() => setImages((previous) => previous.slice(0, -1))}>
          Видалити
        </button>
      </div>
      <p role="status" className="image-status">
        {images.length === 0
          ? 'Зображень немає.'
          : `Зображень: ${images.length}. Задана ширина останнього: ${
            images[images.length - 1].width
          } px (на вузькому екрані обмежується контейнером).`}
      </p>
    </section>
  );
}

export default Image;
