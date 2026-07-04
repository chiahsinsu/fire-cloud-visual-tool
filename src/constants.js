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

  // Arcs: soft translucent white/warm-white bands cut from oversized
  // circles, with one harder edge and one feathered fading edge.
  arcsOn: true,
  arcCount: 5,
  arcBaseRadius: 300,
  arcRadiusVariation: 180,
  arcSpan: 160,
  arcThickness: 120,
  arcOpacity: 35,
  arcSoftness: 45,
  arcFeather: 55,
  arcHardEdge: 65,
  arcFeatherDirection: 'outward', // 'inward' | 'outward'
  arcDirection: 'both', // 'horizontal' | 'vertical' | 'both'
  arcScatterX: 60,
  arcScatterY: 60,

  seed: 1234,
};
