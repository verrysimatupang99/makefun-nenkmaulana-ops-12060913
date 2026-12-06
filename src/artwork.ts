function svgOpen(width: number, height: number, bg = '#dce7e5'): string {
  return `<svg class="art" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="${width}" height="${height}" fill="${bg}"/>`;
}

const close = '</svg>';

function leadHormuz(): string {
  return `${svgOpen(600, 238, '#9cc7d1')}
  <defs>
    <linearGradient id="sea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#a9d3da"/><stop offset="1" stop-color="#4f8798"/></linearGradient>
    <pattern id="chartgrid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="#ffffff" stroke-width="1" opacity=".16"/></pattern>
    <pattern id="wave" width="42" height="14" patternUnits="userSpaceOnUse"><path d="M0 8 Q10 3 21 8 T42 8" fill="none" stroke="#e4f2ef" stroke-width="1.2" opacity=".58"/></pattern>
  </defs>
  <rect width="600" height="238" fill="url(#sea)"/><rect width="600" height="238" fill="url(#chartgrid)"/><rect width="600" height="238" fill="url(#wave)" opacity=".58"/>
  <path d="M0 0 H270 C246 20 229 39 190 55 C143 74 91 83 0 119 Z" fill="#d9bd78"/>
  <path d="M0 0 H270 C246 20 229 39 190 55 C143 74 91 83 0 119" fill="none" stroke="#8b7140" stroke-width="2"/>
  <path d="M600 238 V119 C548 122 516 139 480 161 C438 187 405 207 350 238 Z" fill="#d3b36f"/>
  <path d="M600 119 C548 122 516 139 480 161 C438 187 405 207 350 238" fill="none" stroke="#826a3e" stroke-width="2"/>
  ${[18, 35, 52].map((y) => `<path d="M18 ${y} C76 ${y + 9} 128 ${y - 7} 196 ${y + 10}" fill="none" stroke="#b99c5c" stroke-width="1" opacity=".5"/>`).join('')}
  <text x="78" y="34" font-family="DejaVu Sans" font-size="14" font-weight="700" fill="#664e26" letter-spacing="2">IRAN</text>
  <text x="475" y="220" font-family="DejaVu Sans" font-size="13" font-weight="700" fill="#665027" letter-spacing="1.5">OMAN</text>
  <path d="M117 119 C205 83 330 87 475 139" fill="none" stroke="#f7e7a3" stroke-width="5" stroke-linecap="round" stroke-dasharray="11 9" opacity=".95"/>
  <text x="138" y="96" font-family="DejaVu Sans" font-size="9" font-weight="700" fill="#f8efd0" letter-spacing="1.1">TANKER LANE</text>
  <g transform="translate(210 106) rotate(-8)"><rect x="-34" y="-8" width="68" height="16" rx="4" fill="#22323a"/><rect x="-15" y="-19" width="24" height="12" fill="#eee8d8"/><path d="M34 -4 L50 0 L34 4Z" fill="#22323a"/><path d="M-28 9 C-7 15 19 14 43 8" fill="none" stroke="#d7eeee" stroke-width="2" opacity=".65"/></g>
  <g transform="translate(338 119) rotate(8)"><rect x="-36" y="-9" width="72" height="18" rx="4" fill="#263842"/><rect x="-8" y="-21" width="24" height="13" fill="#f0eadb"/><path d="M36 -5 L54 0 L36 5Z" fill="#263842"/><path d="M-10 -27 C-18 -43 1 -47 4 -31 C12 -48 31 -38 20 -23 C33 -31 42 -13 25 -8" fill="none" stroke="#46534f" stroke-width="8" stroke-linecap="round" opacity=".55"/><path d="M-7 -24 L2 -43 L8 -23 L19 -39 L20 -17 Z" fill="#c84931"/><path d="M2 -23 L8 -34 L12 -19 Z" fill="#f2c14f"/></g>
  <g transform="translate(438 139) rotate(19)"><rect x="-29" y="-7" width="58" height="14" rx="4" fill="#2c3d43"/><rect x="-2" y="-16" width="17" height="9" fill="#efe8d8"/><path d="M29 -4 L43 0 L29 4Z" fill="#2c3d43"/></g>
  <path d="M397 52 L457 82 L505 113" fill="none" stroke="#f4efe0" stroke-width="2" stroke-dasharray="4 5" opacity=".85"/><path d="M505 113 l-11 -1 l7 -8" fill="none" stroke="#f4efe0" stroke-width="2"/><text x="314" y="43" font-family="DejaVu Sans" font-size="9" font-weight="700" fill="#f5eed5">F-16 ACCOUNT DISPUTED</text>
  <g transform="translate(22 154)"><rect width="185" height="58" rx="4" fill="#f6efdb" opacity=".95"/><text x="12" y="17" font-family="DejaVu Sans" font-size="10" font-weight="700" fill="#30444b">DOHA · SIX-POWER TALKS</text><circle cx="35" cy="39" r="12" fill="#d7c493"/><circle cx="35" cy="39" r="5" fill="#f6efdb"/>${[0, 1, 2, 3, 4, 5].map((n) => `<circle cx="${21 + n * 18}" cy="${39 + (n % 2 ? -7 : 7)}" r="5" fill="${['#9b3830', '#2f746d', '#d0a43e', '#4d6f87', '#6c527d', '#78613b'][n]}"/>`).join('')}<text x="116" y="43" font-family="DejaVu Sans" font-size="8.5" fill="#4b5148">exit-ramp push</text></g>
  <g transform="translate(438 20)"><rect width="140" height="52" rx="4" fill="#f7efd9" opacity=".95"/><text x="11" y="16" font-family="DejaVu Sans" font-size="10" font-weight="700" fill="#7f352e">HORMUZ CLAIMS</text><text x="11" y="30" font-family="DejaVu Sans" font-size="8.5" fill="#4d4c42">5 tanker fires · unverified</text><text x="11" y="42" font-family="DejaVu Sans" font-size="8.5" fill="#4d4c42">US confirmation absent</text></g>
  <g transform="translate(18 18)"><rect width="150" height="24" rx="2" fill="#20424e" opacity=".82"/><text x="9" y="16" font-family="DejaVu Sans" font-size="8.5" font-weight="700" fill="#eef2df" letter-spacing=".6">SCHEMATIC SEA CHART</text></g>
${close}`;
}

function gaza(): string {
  return `${svgOpen(320, 74, '#b9c3bd')}
  <rect y="48" width="320" height="26" fill="#59625e"/>
  ${[18, 55, 94, 132, 178, 218, 262].map((x, i) => `<rect x="${x}" y="${18 + (i % 3) * 7}" width="30" height="42" fill="#737d78"/><rect x="${x + 5}" y="${26 + (i % 3) * 7}" width="5" height="6" fill="#d8d2ae" opacity=".65"/><rect x="${x + 17}" y="${37 + (i % 2) * 5}" width="5" height="6" fill="#d8d2ae" opacity=".45"/>`).join('')}
  <path d="M151 35 C134 20 144 10 157 17 C151 1 174 1 176 18 C192 9 201 26 184 36 C174 44 162 44 151 35Z" fill="#e8e1d2" opacity=".9"/>
  <path d="M162 46 C155 36 164 30 171 36 C181 29 190 39 181 48 Z" fill="#c44f35"/>
  <path d="M18 62 H302" stroke="#303936" stroke-width="2" stroke-dasharray="7 6"/>
${close}`;
}

function mine(): string {
  return `${svgOpen(320, 74, '#c9b27c')}
  <path d="M0 15 H320 V74 H0Z" fill="#b98e55"/>
  <path d="M0 20 C68 28 101 20 158 29 C218 39 262 30 320 39 V74 H0Z" fill="#8f6a45"/>
  <path d="M33 30 H287 L259 68 H61Z" fill="#d3b77f"/><path d="M61 39 H259 L244 53 H76Z" fill="#ad8254"/><path d="M96 47 H226 L213 60 H105Z" fill="#76553d"/>
  <g transform="translate(225 22)"><rect x="0" y="14" width="35" height="13" rx="2" fill="#e4c13f"/><rect x="24" y="8" width="12" height="10" fill="#3b4647"/><circle cx="8" cy="29" r="5" fill="#252b2c"/><circle cx="29" cy="29" r="5" fill="#252b2c"/></g>
  <path d="M21 18 l20 -17 l20 17" fill="none" stroke="#4b4033" stroke-width="3"/><path d="M41 1 V25" stroke="#4b4033" stroke-width="2"/>
${close}`;
}

function gambia(): string {
  return `${svgOpen(320, 74, '#d5c477')}
  <circle cx="70" cy="36" r="28" fill="#a8342e"/><rect x="43" y="31" width="54" height="35" rx="5" fill="#7e2b28"/><ellipse cx="70" cy="31" rx="27" ry="10" fill="#c84b3e"/><ellipse cx="70" cy="31" rx="18" ry="5" fill="#3a2725"/>
  <circle cx="70" cy="24" r="6" fill="#f2e5b7"/><path d="M70 31 q-3 12 -1 22" stroke="#f2e5b7" stroke-width="2" fill="none"/>
  ${[128, 174, 220].map((x, i) => `<g transform="translate(${x} 18)"><rect width="34" height="42" rx="3" fill="${['#2f705e', '#31536f', '#8a5b2b'][i]}"/><ellipse cx="17" cy="10" rx="14" ry="5" fill="#f0e7c9" opacity=".9"/><circle cx="17" cy="8" r="4" fill="#f5f0dc"/></g>`).join('')}
  <path d="M255 22 h42 v31 h-42z" fill="#f1e6c4"/><path d="M260 28 h32 M260 35 h32 M260 42 h20" stroke="#675331" stroke-width="2"/>
${close}`;
}

function cyprus(): string {
  return `${svgOpen(320, 74, '#bfd1d7')}
  <path d="M60 34 C90 16 129 20 159 30 C190 41 225 29 255 38 C235 52 192 58 153 53 C111 49 82 49 60 34Z" fill="#e0c988" stroke="#806d3b" stroke-width="2"/>
  <path d="M158 31 C164 38 164 45 158 53" fill="none" stroke="#a33e35" stroke-width="2" stroke-dasharray="4 3"/>
  ${[34, 73, 112, 229, 268].map((x, i) => `<g transform="translate(${x} ${i % 2 ? 13 : 17}) rotate(${i % 2 ? -4 : 3})"><rect width="28" height="36" rx="2" fill="#f7f0d8"/><path d="M6 9 h16 M6 16 h16 M6 23 h10" stroke="#53666b" stroke-width="2"/><rect x="5" y="27" width="8" height="5" fill="#b84235"/></g>`).join('')}
  <circle cx="160" cy="36" r="13" fill="#2f6373" opacity=".92"/><text x="160" y="41" text-anchor="middle" font-family="DejaVu Sans" font-size="13" font-weight="700" fill="#fff">50</text>
${close}`;
}

function flood(): string {
  return `${svgOpen(320, 74, '#89aebc')}
  <path d="M0 42 C46 34 77 49 119 42 C168 34 208 48 258 41 C283 38 304 39 320 43 V74 H0Z" fill="#376f7e"/>
  <path d="M0 49 C57 41 98 57 145 50 C195 43 239 57 320 49" fill="none" stroke="#c4e1e3" stroke-width="3" opacity=".8"/>
  ${[48, 132, 219].map((x, i) => `<g transform="translate(${x} ${i === 1 ? 21 : 25})"><path d="M0 15 L20 0 L40 15Z" fill="#774637"/><rect x="5" y="15" width="30" height="22" fill="#c9a36e"/><rect x="16" y="23" width="8" height="14" fill="#4f3a30"/></g>`).join('')}
  <path d="M250 31 q20 -15 40 0" fill="none" stroke="#f2d37b" stroke-width="4"/><path d="M266 31 v-24" stroke="#5b4a2e" stroke-width="3"/><path d="M266 7 l16 8 l-16 8z" fill="#d65037"/>
  ${[28, 69, 178, 290].map(x => `<path d="M${x} 4 q7 12 0 18 q-7 -6 0 -18" fill="#dceef1" opacity=".8"/>`).join('')}
${close}`;
}

function boj(): string {
  return `${svgOpen(320, 74, '#d8d1c5')}
  <path d="M18 58 C55 54 69 42 103 43 C138 44 158 29 193 31 C232 33 256 17 302 13" fill="none" stroke="#6d527f" stroke-width="5" stroke-linecap="round"/>
  <path d="M18 58 C55 54 69 42 103 43 C138 44 158 29 193 31 C232 33 256 17 302 13 L302 74 H18Z" fill="#6d527f" opacity=".12"/>
  <g transform="translate(58 15)"><rect width="72" height="42" rx="4" fill="#f3ecd9"/><circle cx="36" cy="21" r="14" fill="#b84235"/><text x="36" y="27" text-anchor="middle" font-family="DejaVu Serif" font-size="18" font-weight="700" fill="#fff">¥</text></g>
  <text x="238" y="57" text-anchor="middle" font-family="DejaVu Sans" font-size="10" font-weight="700" fill="#4c3d5b">POLICY RATE</text>
${close}`;
}

function mh370(): string {
  return `${svgOpen(320, 74, '#678da3')}
  <defs><pattern id="sonar" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="15" cy="15" r="4" fill="none" stroke="#c8e2e9" stroke-width="1" opacity=".5"/><circle cx="15" cy="15" r="10" fill="none" stroke="#c8e2e9" stroke-width="1" opacity=".25"/></pattern></defs>
  <rect width="320" height="74" fill="url(#sonar)"/>
  <path d="M0 48 C58 40 99 57 157 48 C220 39 263 55 320 45 V74 H0Z" fill="#294f65" opacity=".82"/>
  <g transform="translate(155 29) rotate(-13)"><path d="M-54 0 L6 -8 L52 0 L6 8Z" fill="#eef0e8"/><path d="M-7 -7 L13 -26 L22 -25 L12 -5Z" fill="#eef0e8"/><path d="M-6 7 L16 23 L24 21 L12 5Z" fill="#d7ded9"/><path d="M45 -2 L60 -9 L56 0 L60 9Z" fill="#eef0e8"/><circle cx="-45" cy="0" r="3" fill="#31536f"/></g>
  <path d="M35 58 H285" stroke="#f1d783" stroke-width="2" stroke-dasharray="6 5"/>
${close}`;
}

function f1(): string {
  return `${svgOpen(320, 74, '#3b4648')}
  <path d="M26 51 C67 17 112 15 154 35 C191 52 230 54 292 20" fill="none" stroke="#e8e0cd" stroke-width="14" stroke-linecap="round"/>
  <path d="M26 51 C67 17 112 15 154 35 C191 52 230 54 292 20" fill="none" stroke="#8d4030" stroke-width="10" stroke-linecap="round" stroke-dasharray="12 10"/>
  <g transform="translate(157 31) rotate(9)"><rect x="-35" y="-7" width="70" height="13" rx="6" fill="#20282d"/><rect x="-4" y="-13" width="22" height="9" rx="3" fill="#d84f37"/><path d="M29 -3 L49 0 L29 4Z" fill="#20282d"/><circle cx="-21" cy="8" r="7" fill="#111"/><circle cx="24" cy="8" r="7" fill="#111"/><circle cx="-21" cy="8" r="3" fill="#aeb8b8"/><circle cx="24" cy="8" r="3" fill="#aeb8b8"/></g>
${close}`;
}

function panelOpen(bg: string): string {
  return `<svg class="art panel-art" viewBox="0 0 148 168" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="148" height="168" fill="${bg}"/>`;
}

function gazaPanel(): string {
  return `${panelOpen('#aeb9b3')}
  <rect y="126" width="148" height="42" fill="#4e5854"/>
  ${[8, 34, 63, 98, 122].map((x, i) => `<rect x="${x}" y="${82 + (i % 2) * 12}" width="22" height="58" fill="#68736e"/><rect x="${x + 5}" y="${94 + (i % 2) * 8}" width="4" height="6" fill="#ddd3a8" opacity=".6"/><rect x="${x + 13}" y="${111}" width="4" height="6" fill="#ddd3a8" opacity=".45"/>`).join('')}
  <path d="M82 91 C68 78 70 62 82 55 C75 39 88 24 102 31 C111 15 133 24 130 44 C145 52 141 74 124 78 C118 95 96 101 82 91Z" fill="#d9d7cb" opacity=".9"/>
  <path d="M93 91 C84 80 89 68 99 64 C96 51 108 43 117 51 C128 47 136 59 129 69 C132 82 117 94 105 90Z" fill="#8e9994" opacity=".78"/>
  <path d="M91 107 L98 91 L104 104 L112 88 L118 110 Z" fill="#c84d32"/>
  <path d="M99 104 L104 95 L109 107 Z" fill="#f1bd55"/>
  <path d="M77 132 H138" stroke="#2f3835" stroke-width="2" stroke-dasharray="6 5"/>
${close}`;
}

function minePanel(): string {
  return `${panelOpen('#c5aa72')}
  <path d="M0 16 C38 25 68 20 96 29 C117 35 132 34 148 29 V168 H0Z" fill="#8e6845"/>
  <path d="M15 35 H133 L112 154 H36Z" fill="#d0b276"/>
  <path d="M28 55 H121 L112 79 H37Z" fill="#a77b51"/>
  <path d="M39 84 H110 L102 106 H48Z" fill="#d0b276"/>
  <path d="M51 112 H99 L91 135 H59Z" fill="#75543e"/>
  <path d="M20 42 H128 M30 70 H117 M42 96 H107 M55 123 H94" stroke="#ead39b" stroke-width="2" opacity=".6"/>
  <g transform="translate(82 29)"><rect x="0" y="14" width="35" height="14" rx="2" fill="#e2bd3f"/><rect x="23" y="7" width="13" height="11" fill="#344041"/><circle cx="8" cy="31" r="5" fill="#242b2c"/><circle cx="29" cy="31" r="5" fill="#242b2c"/></g>
  <path d="M18 28 l19 -19 l20 19" fill="none" stroke="#453a30" stroke-width="3"/><path d="M37 9 v33" stroke="#453a30" stroke-width="2"/>
${close}`;
}

function generic(seed: string): string {
  return `${svgOpen(320, 74, '#c9d1c6')}<circle cx="160" cy="37" r="25" fill="#b84235" opacity=".85"/><text x="160" y="43" text-anchor="middle" font-family="DejaVu Sans" font-size="15" font-weight="700" fill="#fff">${seed.slice(0, 2).toUpperCase()}</text>${close}`;
}

export function panelArtworkFor(id: string): string {
  switch (id) {
    case 'gaza-sabih': return gazaPanel();
    case 'reko-diq': return minePanel();
    default: return artworkFor(id);
  }
}

export function artworkFor(id: string, lead = false): string {
  if (lead) return leadHormuz();
  switch (id) {
    case 'gaza-sabih': return gaza();
    case 'reko-diq': return mine();
    case 'gambia-vote': return gambia();
    case 'cyprus-vote': return cyprus();
    case 'ecuador-floods': return flood();
    case 'boj-rate': return boj();
    case 'mh370': return mh370();
    case 'abu-dhabi-f1': return f1();
    default: return generic(id);
  }
}
