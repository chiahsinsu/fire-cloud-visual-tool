import SliderInput from './SliderInput';
import SegmentedControl from './SegmentedControl';
import ColorSwatches from './ColorSwatches';

export default function ControlPanel({ params, setParam, onRandomize, onReset, onExport }) {
  return (
    <aside className="sidebar">
      <header className="sidebar-header">
        <h1>Fire Cloud</h1>
        <p>Generative Visual Tool</p>
      </header>

      <section className="panel-section">
        <h2>Active Colors</h2>
        <ColorSwatches
          activeColors={params.activeColors}
          onChange={(colors) => setParam('activeColors', colors)}
        />
        <p className="hint">At least 2 colors stay active.</p>
      </section>

      <section className="panel-section">
        <h2>Gradient</h2>
        <SegmentedControl
          label="Mode"
          value={params.gradientMode}
          onChange={(v) => setParam('gradientMode', v)}
          options={[
            { value: 'linear', label: 'Linear' },
            { value: 'radial', label: 'Radial' },
            { value: 'blob', label: 'Blob' },
          ]}
        />
        {params.gradientMode === 'linear' && (
          <SliderInput
            label="Direction"
            min={0}
            max={360}
            value={params.gradientDirection}
            onChange={(v) => setParam('gradientDirection', v)}
          />
        )}
      </section>

      {params.gradientMode === 'blob' && (
        <section className="panel-section">
          <h2>Blobs</h2>
          <SliderInput
            label="Count"
            min={1}
            max={12}
            value={params.blobCount}
            onChange={(v) => setParam('blobCount', v)}
          />
          <SliderInput
            label="Size"
            min={10}
            max={80}
            value={params.blobSize}
            onChange={(v) => setParam('blobSize', v)}
          />
          <SliderInput
            label="Blur"
            min={0}
            max={80}
            value={params.blobBlur}
            onChange={(v) => setParam('blobBlur', v)}
          />
        </section>
      )}

      <section className="panel-section">
        <div className="section-toggle">
          <h2>Curves</h2>
          <button
            type="button"
            role="switch"
            aria-checked={params.curveOn}
            className={params.curveOn ? 'toggle on' : 'toggle'}
            onClick={() => setParam('curveOn', !params.curveOn)}
          >
            <span className="toggle-knob" />
          </button>
        </div>
        {params.curveOn && (
          <>
            <SliderInput
              label="Count"
              min={1}
              max={10}
              value={params.curveCount}
              onChange={(v) => setParam('curveCount', v)}
            />
            <SliderInput
              label="Thickness"
              min={10}
              max={200}
              value={params.curveThickness}
              onChange={(v) => setParam('curveThickness', v)}
            />
            <SliderInput
              label="Opacity"
              min={0}
              max={100}
              value={params.curveOpacity}
              onChange={(v) => setParam('curveOpacity', v)}
            />
            <SliderInput
              label="Blur"
              min={0}
              max={80}
              value={params.curveBlur}
              onChange={(v) => setParam('curveBlur', v)}
            />
            <SliderInput
              label="Curvature"
              min={0}
              max={100}
              value={params.curveCurvature}
              onChange={(v) => setParam('curveCurvature', v)}
            />
            <SegmentedControl
              label="Direction"
              value={params.curveDirection}
              onChange={(v) => setParam('curveDirection', v)}
              options={[
                { value: 'horizontal', label: 'Horizontal' },
                { value: 'vertical', label: 'Vertical' },
              ]}
            />
          </>
        )}
      </section>

      <section className="panel-section">
        <h2>Seed</h2>
        <div className="control-row">
          <input
            className="seed-input"
            type="number"
            value={params.seed}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (!Number.isNaN(v)) setParam('seed', Math.floor(v));
            }}
          />
        </div>
      </section>

      <section className="panel-section buttons">
        <button type="button" className="btn" onClick={onRandomize}>
          Randomize
        </button>
        <button type="button" className="btn" onClick={onReset}>
          Reset
        </button>
        <button type="button" className="btn primary" onClick={onExport}>
          Export PNG
        </button>
      </section>
    </aside>
  );
}
