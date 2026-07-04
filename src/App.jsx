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

  // Keeps activeColors and the draggable colorOrder in sync:
  // newly activated colors join the end of the order, deactivated
  // colors leave it. At least 2 colors always stay active.
  const toggleColor = useCallback((color) => {
    setParams((prev) => {
      const isActive = prev.activeColors.includes(color);
      if (isActive) {
        if (prev.activeColors.length <= 2) return prev;
        return {
          ...prev,
          activeColors: prev.activeColors.filter((c) => c !== color),
          colorOrder: prev.colorOrder.filter((c) => c !== color),
        };
      }
      return {
        ...prev,
        activeColors: [...prev.activeColors, color],
        colorOrder: [...prev.colorOrder, color],
      };
    });
  }, []);

  // New seed only — colors, order, modes, and manual settings are untouched.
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
        onToggleColor={toggleColor}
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
