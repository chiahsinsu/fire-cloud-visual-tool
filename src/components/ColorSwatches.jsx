import { BRAND_COLORS } from '../constants';

// Selectable brand color swatches. At least 2 colors must stay active,
// so deselecting is blocked when only 2 remain.
export default function ColorSwatches({ activeColors, onChange }) {
  const toggle = (color) => {
    const isActive = activeColors.includes(color);
    if (isActive) {
      if (activeColors.length <= 2) return;
      onChange(activeColors.filter((c) => c !== color));
    } else {
      // Keep brand order regardless of click order.
      onChange(BRAND_COLORS.filter((c) => activeColors.includes(c) || c === color));
    }
  };

  return (
    <div className="swatches">
      {BRAND_COLORS.map((color) => {
        const isActive = activeColors.includes(color);
        return (
          <button
            key={color}
            type="button"
            title={color}
            className={isActive ? 'swatch active' : 'swatch'}
            style={{ backgroundColor: color }}
            onClick={() => toggle(color)}
            aria-pressed={isActive}
          />
        );
      })}
    </div>
  );
}
