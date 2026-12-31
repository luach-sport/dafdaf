// דפדף icon artwork: two dapim, one behind the other. The front one is laid out like a page of Gemara, with the
// Gemara in the middle marked as learned and Rashi and Tosafot around it. Drawn in a 200x200 box.
export const COLORS = { bg: '#0B2A6B', back: '#6FA3EA', page: '#FFFFFF', side: '#BBD3F5', gemara: '#2F6BD0' };

export function glyph() {
  return `<rect x="42" y="58" width="98" height="122" rx="7" fill="${COLORS.back}"/>` +
    `<rect x="60" y="22" width="102" height="132" rx="8" fill="${COLORS.page}" stroke="${COLORS.bg}" stroke-width="6"/>` +
    `<path d="M113 36H149V142H134V52H113ZM109 36H73V142H88V52H109Z" fill="${COLORS.side}"/>` +
    `<rect x="93" y="57" width="36" height="85" rx="2" fill="${COLORS.gemara}"/>` +
    `<path d="M101 100L108.5 108L121.5 91" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
}

// shape: 'square' (rounded square), 'full' (square edge to edge: iPhone / maskable), 'circle', 'none' (transparent)
export function iconSvg({ size = 1024, shape = 'square', scale = 1 } = {}) {
  let bg = '';
  if (shape === 'square') bg = `<rect width="200" height="200" rx="46" fill="${COLORS.bg}"/>`;
  else if (shape === 'full') bg = `<rect width="200" height="200" fill="${COLORS.bg}"/>`;
  else if (shape === 'circle') bg = `<circle cx="100" cy="100" r="100" fill="${COLORS.bg}"/>`;
  const g = `<g transform="translate(100 100) scale(${scale}) translate(-102 -100)">${glyph()}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 200 200">${bg}${g}</svg>`;
}
