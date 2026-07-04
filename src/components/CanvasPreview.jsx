import { useEffect, useRef } from 'react';
import p5 from 'p5';
import { renderArtwork } from '../p5/renderArtwork';

const MAX_PREVIEW_SIZE = 720;

// Hosts the p5 instance. The sketch reads params from a ref and only
// redraws when React tells it to, so nothing animates.
export default function CanvasPreview({ params }) {
  const containerRef = useRef(null);
  const instanceRef = useRef(null);
  const paramsRef = useRef(params);
  paramsRef.current = params;

  useEffect(() => {
    const container = containerRef.current;
    const getSize = () => {
      const rect = container.getBoundingClientRect();
      return Math.max(200, Math.min(rect.width, rect.height, MAX_PREVIEW_SIZE));
    };

    const sketch = (p) => {
      p.setup = () => {
        const s = getSize();
        p.createCanvas(s, s);
        p.noLoop();
      };
      p.draw = () => {
        renderArtwork(p.drawingContext, paramsRef.current, p.width);
      };
      p.windowResized = () => {
        const s = getSize();
        p.resizeCanvas(s, s);
        p.redraw();
      };
    };

    instanceRef.current = new p5(sketch, container);
    return () => instanceRef.current.remove();
  }, []);

  useEffect(() => {
    instanceRef.current?.redraw();
  }, [params]);

  return <div className="canvas-preview" ref={containerRef} />;
}
