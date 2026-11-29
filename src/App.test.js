import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import photoSources from './assets/sources.json';

// Missing coursework components fail assertions before implementation.
const load = (path) => {
  try {
    return require(`./components/${path}`).default;
  } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error;
    return undefined;
  }
};
const Header = load('Header');
const Content = load('Content');
const Image = load('Image');
const GoodsCard = load('GoodsCard');
const cityImages = () => screen.queryAllByAltText('Пам’ятник леву у Львові');
const click = (name) => fireEvent.click(screen.getByRole('button', { name }));

test('Header and Image are functions; Content is a React class component', () => {
  expect(Header).toEqual(expect.any(Function));
  expect(Image).toEqual(expect.any(Function));
  expect(Header.prototype?.isReactComponent).toBeUndefined();
  expect(Image.prototype?.isReactComponent).toBeUndefined();
  expect(Content?.prototype?.isReactComponent).toBeTruthy();
});

test('App renders the biography and both coursework tasks', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: "Товстоп'ят Олександр Олегович" })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Галерея товарів' })).toBeInTheDocument();
  expect(cityImages()).toHaveLength(1);
  expect(cityImages()[0]).toHaveAttribute('width', '700');
});

test('the page has no photo credits footer or processing note', () => {
  render(<App />);
  expect(screen.queryByRole('heading', { name: 'Автори фотографій товарів' })).not.toBeInTheDocument();
  expect(screen.queryByText('Фото зменшено та збережено як JPEG без кадрування.')).not.toBeInTheDocument();
});

test('image status shows only the current last image size', () => {
  render(<App />);
  const status = screen.getByRole('status');
  expect(status).toHaveTextContent(/^Розмір зображення: 700px$/);
  click('Додати');
  click('Збільшити');
  expect(status).toHaveTextContent(/^Розмір зображення: 750px$/);
  click('Видалити');
  expect(status).toHaveTextContent(/^Розмір зображення: 700px$/);
  click('Видалити');
  expect(status).toHaveTextContent(/^Зображень немає\.$/);
  click('Додати');
  expect(status).toHaveTextContent(/^Розмір зображення: 700px$/);
});

test('all six replacement product photos permit use without attribution', () => {
  expect(photoSources).toHaveLength(6);
  photoSources.forEach((source) => {
    expect(source.license).toBe('CC0');
    expect(source.license_url).toBe('https://creativecommons.org/publicdomain/zero/1.0/');
  });
});

test('the hobby heading alternates the two original palettes independently', () => {
  render(<App />);
  const heading = screen.getByRole('button', { name: 'Хобі:' });
  const list = screen.getByRole('button', { name: 'Перемкнути кольори списку хобі' });
  fireEvent.click(heading);
  expect(heading.style.backgroundColor).toBe('rgb(30, 58, 138)');
  expect(heading.style.color).toBe('rgb(255, 255, 255)');
  expect(list.style.backgroundColor).toBe('');
  fireEvent.click(heading);
  expect(heading.style.backgroundColor).toBe('rgb(253, 224, 71)');
});

test('the hobby list alternates the two original palettes independently', () => {
  render(<App />);
  const heading = screen.getByRole('button', { name: 'Хобі:' });
  const list = screen.getByRole('button', { name: 'Перемкнути кольори списку хобі' });
  fireEvent.click(list);
  expect(list.style.backgroundColor).toBe('rgb(6, 95, 70)');
  expect(list.style.color).toBe('rgb(236, 253, 245)');
  expect(heading.style.backgroundColor).toBe('');
  fireEvent.click(list);
  expect(list.style.backgroundColor).toBe('rgb(251, 207, 232)');
});

test.each(['Enter', ' '])('palette controls support keyboard %p', (key) => {
  render(<App />);
  const list = screen.getByRole('button', { name: 'Перемкнути кольори списку хобі' });
  fireEvent.keyDown(list, { key });
  expect(list.style.backgroundColor).toBe('rgb(6, 95, 70)');
});

test('add, last-only delete, empty actions and add-after-empty remain safe', () => {
  render(<App />);
  const original = cityImages()[0];
  click('Додати');
  expect(cityImages()).toHaveLength(2);
  click('Видалити');
  expect(cityImages()).toEqual([original]);
  click('Видалити');
  expect(cityImages()).toHaveLength(0);
  click('Видалити');
  click('Збільшити');
  click('Зменшити');
  expect(cityImages()).toHaveLength(0);
  click('Додати');
  expect(cityImages()).toHaveLength(1);
  expect(cityImages()[0]).toHaveAttribute('width', '700');
});

test('resizing changes only the last image by exactly fifty pixels', () => {
  render(<App />);
  click('Додати');
  click('Збільшити');
  expect(cityImages()[0]).toHaveAttribute('width', '700');
  expect(cityImages()[1]).toHaveAttribute('width', '750');
  click('Зменшити');
  expect(cityImages()[1]).toHaveAttribute('width', '700');
});

test('image widths never exceed 1100 or fall below 150', () => {
  render(<App />);
  for (let i = 0; i < 12; i += 1) click('Збільшити');
  expect(cityImages()[0]).toHaveAttribute('width', '1100');
  for (let i = 0; i < 25; i += 1) click('Зменшити');
  expect(cityImages()[0]).toHaveAttribute('width', '150');
  click('Збільшити');
  expect(cityImages()[0]).toHaveAttribute('width', '200');
});

test('city links retain the destination and safe new-window attributes', () => {
  render(<App />);
  click('Додати');
  cityImages().forEach((image) => {
    expect(image.closest('a')).toHaveAttribute('href', 'https://lviv.travel/ua/city-card');
    expect(image.closest('a')).toHaveAttribute('target', '_blank');
    expect(image.closest('a')).toHaveAttribute('rel', 'noopener noreferrer');
  });
});

test('GoodsCard renders its own photo, name and price from different props', () => {
  expect(GoodsCard).toEqual(expect.any(Function));
  render(<>
    <GoodsCard image="/fixture-apple.jpg" name="Тестове яблуко" price={15} />
    <GoodsCard image="/fixture-pear.jpg" name="Тестова груша" price={20} />
  </>);
  const apple = screen.getByRole('article', { name: 'Тестове яблуко' });
  const pear = screen.getByRole('article', { name: 'Тестова груша' });
  expect(within(apple).getByRole('img')).toHaveAttribute('src', '/fixture-apple.jpg');
  expect(within(apple).getByText(/15.*грн/)).toBeInTheDocument();
  expect(within(pear).getByRole('img')).toHaveAttribute('src', '/fixture-pear.jpg');
  expect(within(pear).getByText(/20.*грн/)).toBeInTheDocument();
});

test('gallery has six distinct goods with photos, names and prices', () => {
  render(<App />);
  const gallery = screen.getByRole('region', { name: 'Галерея товарів' });
  const cards = within(gallery).getAllByRole('article');
  expect(cards).toHaveLength(6);
  const names = ['Яблуко', 'Груша', 'Виноград', 'Апельсин', 'Банан', 'Лимон'];
  names.forEach((name, index) => {
    expect(within(cards[index]).getByRole('heading', { name })).toBeInTheDocument();
    expect(within(cards[index]).getByRole('img', { name })).toHaveAttribute('src');
    expect(within(cards[index]).getByText(/Ціна: \d+ грн/)).toBeInTheDocument();
  });
});
