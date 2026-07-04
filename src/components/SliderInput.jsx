// Slider + numeric input pair that stay synchronized.
export default function SliderInput({ label, value, min, max, step = 1, onChange }) {
  const clamp = (v) => Math.min(max, Math.max(min, v));

  const handleNumber = (e) => {
    const v = Number(e.target.value);
    if (!Number.isNaN(v)) onChange(clamp(v));
  };

  return (
    <div className="control-row">
      <label className="control-label">{label}</label>
      <div className="slider-input">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleNumber}
        />
      </div>
    </div>
  );
}
