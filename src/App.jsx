import { useState } from 'react';
import Grid from './components/Grid';
import { cards } from './data/data';

export default function App() {
  const [openedItems, setOpenedItems] = useState([]);
  const [flipsCount, setFlipsCount] = useState(0);
  const finishedItems = ['5'];

  //кнопка для закриття всіх карток
  const handleReset = () => {
    setOpenedItems([]);
  };


  // Якщо натиснути на картку її id буде додано до масиву и лічільник збільшиться на 1
  const handleCardClick = (id) => {
    if (openedItems.includes(id)) {
      return;
    }
    setFlipsCount((count) => count + 1);
    setOpenedItems((items) => [...items, id]);
  };

  return (
    <section className="game">
      <h1 className="game-title">Memory</h1>
      <p className="stats">
        Відкрито карток: <b>{flipsCount}</b>
      </p>
      <button className="reset-button" type="button" onClick={handleReset}>
        Закрити всі картки
      </button>
      <Grid
        cards={cards} 
        openedItems={openedItems}
        finishedItems={finishedItems}
        onCardClick={handleCardClick}
      />
    </section>
  );
}