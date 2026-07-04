import { useState } from 'react';

// Draggable swatch row for ordering the active colors. The sequence here
// defines the gradient direction: start-to-end (linear) or center-to-edge
// (radial). Plain HTML5 drag & drop, no library.
export default function ColorOrder({ colorOrder, onChange }) {
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);

  const handleDrop = (targetIndex) => {
    if (dragIndex === null || dragIndex === targetIndex) return;
    const next = [...colorOrder];
    const [moved] = next.splice(dragIndex, 1);
    next.splice(targetIndex, 0, moved);
    onChange(next);
  };

  return (
    <div className="color-order">
      {colorOrder.map((color, index) => (
        <button
          key={color}
          type="button"
          title={`${color} — drag to reorder`}
          draggable
          className={
            'order-swatch' +
            (index === dragIndex ? ' dragging' : '') +
            (index === overIndex && index !== dragIndex ? ' drop-target' : '')
          }
          style={{ backgroundColor: color }}
          onDragStart={() => setDragIndex(index)}
          onDragOver={(e) => {
            e.preventDefault();
            setOverIndex(index);
          }}
          onDragLeave={() => setOverIndex(null)}
          onDrop={(e) => {
            e.preventDefault();
            handleDrop(index);
            setDragIndex(null);
            setOverIndex(null);
          }}
          onDragEnd={() => {
            setDragIndex(null);
            setOverIndex(null);
          }}
        >
          <span className="order-index">{index + 1}</span>
        </button>
      ))}
    </div>
  );
}
