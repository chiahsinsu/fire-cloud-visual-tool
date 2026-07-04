import { BRAND_COLORS } from '../constants';

// Selectable brand color swatches. At least 2 colors must stay active,
// so deselecting is blocked when only 2 remain. Toggling reports the
// color so the parent can keep activeColors and colorOrder in sync.
export default function ColorSwatches({ activeColors, onToggle }) {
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
            onClick={() => onToggle(color)}
            aria-pressed={isActive}
          />
        );
      })}
    </div>
  );
}
