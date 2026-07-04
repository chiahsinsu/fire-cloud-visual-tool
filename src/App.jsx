import { useCallback, useState } from 'react';
import ControlPanel from './components/ControlPanel';
import CanvasPreview from './components/CanvasPreview';
import { DEFAULT_PARAMS } from './constants';
import { exportPng } from './p5/exportImage';

export default function App() {
  const [params, setParams] = useState(DEFAULT_PARAMS);

  const setParam = useCallback((key, value) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  }, []);

  // New seed only — colors, mode, and manual settings are untouched.
  const randomize = useCallback(() => {
    setParams((prev) => ({ ...prev, seed: Math.floor(Math.random() * 99999) + 1 }));
  }, []);

  const reset = useCallback(() => setParams(DEFAULT_PARAMS), []);

  const handleExport = useCallback(() => exportPng(params), [params]);

  return (
    <div className="app">
      <ControlPanel
        params={params}
        setParam={setParam}
        onRandomize={randomize}
        onReset={reset}
        onExport={handleExport}
      />
      <main className="preview-area">
        <CanvasPreview params={params} />
        <p className="preview-note">Export size: 1000 × 1000 px</p>
      </main>
    </div>
  );
}
