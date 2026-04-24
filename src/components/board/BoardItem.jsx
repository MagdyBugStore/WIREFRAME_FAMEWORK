import React from 'react';
export default function BoardItem({ id, name, children }) {
  return (
    <div className="board-item">
      <div className="board-item-id">{id}</div>
      {children}
      <div className="board-item-name">{name}</div>
    </div>
  );
}
