// Segmented control for mutually exclusive options.
export default function SegmentedControl({ label, options, value, onChange }) {
  return (
    <div className="control-row">
      {label && <label className="control-label">{label}</label>}
      <div className="segmented">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            className={opt.value === value ? 'segment active' : 'segment'}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
