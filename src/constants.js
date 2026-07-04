export const BRAND_COLORS = [
  '#D61818',
  '#E14C4C',
  '#FF4944',
  '#FF8F4B',
  '#FFAA02',
  '#FFB834',
  '#FEC589',
  '#FFCFC1',
];

export const EXPORT_SIZE = 1000;

export const DEFAULT_PARAMS = {
  // Colors: activeColors tracks which are enabled, colorOrder is the
  // user-draggable sequence actually used by the gradients.
  activeColors: ['#D61818', '#FF8F4B', '#FFB834'],
  colorOrder: ['#D61818', '#FF8F4B', '#FFB834'],

  gradientMode: 'blob', // 'linear' | 'radial' | 'blob'
  gradientDirection: 0,

  radialCenterX: 50,
  radialCenterY: 50,
  radialSpread: 100,

  blobCount: 6,
  blobSize: 55,
  blobBlur: 50,
  blobBlend: 'normal', // 'normal' | 'multiply' | 'screen' | 'overlay'

  curveOn: true,
  curveType: 'wave', // 'wave' | 'arc'

  waveCount: 3,
  waveThickness: 90,
  waveOpacity: 45,
  waveBlur: 35,
  waveCurvature: 60,
  waveDirection: 'horizontal', // 'horizontal' | 'vertical' | 'both'

  arcCount: 4,
  arcThickness: 80,
  arcOpacity: 35,
  arcBlur: 30,
  arcRadius: 250,
  arcDirection: 'horizontal', // 'horizontal' | 'vertical' | 'both'
  arcColorMode: 'warm-white', // 'white' | 'warm-white' | 'brand-tone'
  arcPositionSpread: 50,

  seed: 1234,
};
