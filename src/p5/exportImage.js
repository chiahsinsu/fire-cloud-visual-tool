import { renderArtwork } from './renderArtwork';
import { EXPORT_SIZE } from '../constants';

// Renders the artwork at full export resolution on an off-screen canvas
// and triggers a PNG download. Only the artwork is exported, never the UI.
export function exportPng(params) {
  const canvas = document.createElement('canvas');
  canvas.width = EXPORT_SIZE;
  canvas.height = EXPORT_SIZE;
  renderArtwork(canvas.getContext('2d'), params, EXPORT_SIZE);

  const link = document.createElement('a');
  link.download = `fire-cloud-visual-${params.seed}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
