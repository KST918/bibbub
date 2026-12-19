import { useState } from "react";
import Card from "./Card";

export default function Grid({ cards, onCardOpen, finishedItems, onCardClick }) {
  const handleReset = () => {
    setOpenedItems([]);
  };

  const items = cards.map((item) => (
    <Card
      key={item.id}
      item={item}
      isOpened={openedItems.includes(item.id)}
      isFinished={finishedItems.includes(item.id)}
      onCardClick={onCardClick}
    />
  ));

  return (
    <>
      <button className="reset-button" type="button" onClick={handleReset}>
        Закрити всі картки
      </button>
      <ul className="cards">{items}</ul>
    </>
  );
}
