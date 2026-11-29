import './App.css';
import Header from './components/Header';
import Content from './components/Content';
import Image from './components/Image';
import GoodsCard from './components/GoodsCard';
import goods from './data/goods';
import sources from './assets/sources.json';

function App() {
  return (
    <main>
      <h1>Лабораторна робота №7 · React</h1>
      <section aria-label="Перенесення лабораторної роботи №4">
        <Header />
        <Content />
        <Image />
      </section>
      <section className="goods-section" aria-labelledby="goods-title">
        <h2 id="goods-title">Галерея товарів</h2>
        <p>Навчальні товари: умовна ціна за 1 кг.</p>
        <div className="goods-grid">
          {goods.map((item) => (
            <GoodsCard key={item.id} image={item.image}
              name={item.name} price={item.price} />
          ))}
        </div>
        <footer className="photo-credits">
          <h3>Автори фотографій товарів</h3>
          <ul>
            {sources.map((source) => (
              <li key={source.file}>
                <a href={source.source}>{source.file}</a> — {source.author};
                {' '}<a href={source.license_url}>{source.license}</a>.
              </li>
            ))}
          </ul>
          <p>Фото зменшено та збережено як JPEG без кадрування.</p>
        </footer>
      </section>
    </main>
  );
}

export default App;
