import Card from './Card';
import { useState } from 'react';

export default function Grid({ cards }) {
  const [openedItems, setOpenedItems] = useState([]);
  const finishedItems = ['5'];
  const handleCardClick = (id) => {
    setOpenedItems((items) => [...items, id]);
    console.log("Відкриті картки:", openedItems);
  }
  const items = cards.map((item) => (
    <Card 
      key={item.id} 
      item={item} 
      isOpened={openedItems.includes(item.id)} 
      isFinished={finishedItems.includes(item.id)} 
      onCardClick={handleCardClick} />
  ));

  return <ul className="cards">{items}</ul>;
}
