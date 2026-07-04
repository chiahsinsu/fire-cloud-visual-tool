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
  activeColors: ['#D61818', '#E14C4C', '#FF4944', '#FF8F4B', '#FFAA02'],
  colorOrder: ['#D61818', '#FF8F4B', '#FF4944', '#FFAA02', '#E14C4C'],

  gradientMode: 'blob', // 'linear' | 'radial' | 'blob'
  gradientDirection: 0,

  radialCenterX: 50,
  radialCenterY: 50,
  radialSpread: 100,

  blobCount: 41,
  blobSize: 23,
  blobBlur: 80,
  blobBlend: 'normal', // 'normal' | 'multiply' | 'screen' | 'overlay'

  // Arcs: soft translucent white/warm-white bands cut from oversized
  // circles, with one harder edge and one feathered fading edge.
  arcsOn: true,
  arcCount: 3,
  arcBaseRadius: 339,
  arcRadiusVariation: 297,
  arcSpan: 360,
  arcThickness: 16,
  arcOpacity: 35,
  arcSoftness: 1,
  arcFeather: 100,
  arcHardEdge: 100,
  arcFeatherDirection: 'inward', // 'inward' | 'outward'
  arcDirection: 'both', // 'horizontal' | 'vertical' | 'both'
  arcScatterX: 64,
  arcScatterY: 38,

  seed: 24354,
};
