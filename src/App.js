import './App.css';
import Header from './components/Header';
import Content from './components/Content';
import Image from './components/Image';
import GoodsCard from './components/GoodsCard';
import goods from './data/goods';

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
      </section>
    </main>
  );
}

export default App;
