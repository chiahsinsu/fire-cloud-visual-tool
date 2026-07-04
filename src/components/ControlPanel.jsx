import SliderInput from './SliderInput';
import SegmentedControl from './SegmentedControl';
import ColorSwatches from './ColorSwatches';
import ColorOrder from './ColorOrder';

function blobDensityNote(count) {
  if (count > 70) return 'Experimental density — preview may be slower.';
  if (count > 40) return 'Dense — high blob counts may reduce preview performance.';
  return null;
}

export default function ControlPanel({
  params,
  setParam,
  onToggleColor,
  onRandomize,
  onReset,
  onExport,
}) {
  const densityNote = blobDensityNote(params.blobCount);

  return (
    <aside className="sidebar">
      <header className="sidebar-header">
        <h1>Fire Cloud</h1>
        <p>Generative Visual Tool v2</p>
      </header>

      <section className="panel-section">
        <h2>Active Colors</h2>
        <ColorSwatches activeColors={params.activeColors} onToggle={onToggleColor} />
        <p className="hint">At least 2 colors stay active.</p>
      </section>

      <section className="panel-section">
        <h2>Color Order</h2>
        <ColorOrder
          colorOrder={params.colorOrder}
          onChange={(order) => setParam('colorOrder', order)}
        />
        <p className="hint">Drag to reorder. Linear: start → end. Radial: center → edge.</p>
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
        {params.gradientMode === 'radial' && (
          <>
            <SliderInput
              label="Center X"
              min={0}
              max={100}
              value={params.radialCenterX}
              onChange={(v) => setParam('radialCenterX', v)}
            />
            <SliderInput
              label="Center Y"
              min={0}
              max={100}
              value={params.radialCenterY}
              onChange={(v) => setParam('radialCenterY', v)}
            />
            <SliderInput
              label="Spread"
              min={0}
              max={200}
              value={params.radialSpread}
              onChange={(v) => setParam('radialSpread', v)}
            />
          </>
        )}
      </section>

      {params.gradientMode === 'blob' && (
        <section className="panel-section">
          <h2>Blobs</h2>
          <SliderInput
            label="Count"
            min={1}
            max={100}
            value={params.blobCount}
            onChange={(v) => setParam('blobCount', v)}
          />
          {densityNote && <p className="hint">{densityNote}</p>}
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
          <SegmentedControl
            label="Blend Mode"
            value={params.blobBlend}
            onChange={(v) => setParam('blobBlend', v)}
            options={[
              { value: 'normal', label: 'Normal' },
              { value: 'multiply', label: 'Multiply' },
              { value: 'screen', label: 'Screen' },
              { value: 'overlay', label: 'Overlay' },
            ]}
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
            <SegmentedControl
              label="Curve Type"
              value={params.curveType}
              onChange={(v) => setParam('curveType', v)}
              options={[
                { value: 'wave', label: 'Wave' },
                { value: 'arc', label: 'Arc' },
              ]}
            />

            {params.curveType === 'wave' && (
              <>
                <SliderInput
                  label="Count"
                  min={1}
                  max={10}
                  value={params.waveCount}
                  onChange={(v) => setParam('waveCount', v)}
                />
                <SliderInput
                  label="Thickness"
                  min={10}
                  max={200}
                  value={params.waveThickness}
                  onChange={(v) => setParam('waveThickness', v)}
                />
                <SliderInput
                  label="Opacity"
                  min={0}
                  max={100}
                  value={params.waveOpacity}
                  onChange={(v) => setParam('waveOpacity', v)}
                />
                <SliderInput
                  label="Blur"
                  min={0}
                  max={80}
                  value={params.waveBlur}
                  onChange={(v) => setParam('waveBlur', v)}
                />
                <SliderInput
                  label="Curvature"
                  min={0}
                  max={100}
                  value={params.waveCurvature}
                  onChange={(v) => setParam('waveCurvature', v)}
                />
                <SegmentedControl
                  label="Direction"
                  value={params.waveDirection}
                  onChange={(v) => setParam('waveDirection', v)}
                  options={[
                    { value: 'horizontal', label: 'Horizontal' },
                    { value: 'vertical', label: 'Vertical' },
                    { value: 'both', label: 'Both' },
                  ]}
                />
              </>
            )}

            {params.curveType === 'arc' && (
              <>
                <SliderInput
                  label="Count"
                  min={1}
                  max={20}
                  value={params.arcCount}
                  onChange={(v) => setParam('arcCount', v)}
                />
                <SliderInput
                  label="Thickness"
                  min={10}
                  max={200}
                  value={params.arcThickness}
                  onChange={(v) => setParam('arcThickness', v)}
                />
                <SliderInput
                  label="Opacity"
                  min={0}
                  max={100}
                  value={params.arcOpacity}
                  onChange={(v) => setParam('arcOpacity', v)}
                />
                <SliderInput
                  label="Blur"
                  min={0}
                  max={80}
                  value={params.arcBlur}
                  onChange={(v) => setParam('arcBlur', v)}
                />
                <SliderInput
                  label="Radius"
                  min={1}
                  max={500}
                  value={params.arcRadius}
                  onChange={(v) => setParam('arcRadius', v)}
                />
                <SliderInput
                  label="Position Spread"
                  min={0}
                  max={100}
                  value={params.arcPositionSpread}
                  onChange={(v) => setParam('arcPositionSpread', v)}
                />
                <SegmentedControl
                  label="Direction"
                  value={params.arcDirection}
                  onChange={(v) => setParam('arcDirection', v)}
                  options={[
                    { value: 'horizontal', label: 'Horizontal' },
                    { value: 'vertical', label: 'Vertical' },
                    { value: 'both', label: 'Both' },
                  ]}
                />
                <SegmentedControl
                  label="Color Mode"
                  value={params.arcColorMode}
                  onChange={(v) => setParam('arcColorMode', v)}
                  options={[
                    { value: 'white', label: 'White' },
                    { value: 'warm-white', label: 'Warm' },
                    { value: 'brand-tone', label: 'Brand' },
                  ]}
                />
              </>
            )}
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
