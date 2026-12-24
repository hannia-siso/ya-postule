const T='#2b2140',M='#cbbcee';
// ---- trazo a mano (A). base y=100, altura x=50
const Y='M4 36C8 22 19 20 23 31C28 45 25 63 38 63C51 63 59 44 62 21C61 52 61 82 55 106C50 126 34 132 27 119';
const a='M80 60C86 47 109 46 109 67C109 80 108 92 111 100M109 75C93 70 77 76 77 88C77 103 101 104 109 89';
const P=['M14 23C13 50 13 76 12 101','M2 33C12 14 56 12 56 40C56 62 32 69 14 64'];
const o='M82 52C66 52 61 67 62 78C63 92 73 101 84 100C98 99 104 86 102 73C100 59 91 50 79 53';
const s='M139 58C131 48 116 51 116 62C116 76 141 74 141 88C141 102 120 104 113 93';
const tS='M169 22C167 48 165 74 167 88C168 99 176 102 184 97';
const leaves=['M167 57C156 57 148 51 146 41C157 40 166 46 167 57Z','M167 57C168 44 178 37 191 38C189 50 180 57 167 57Z','M169 26C161 19 162 9 170 1C178 9 178 19 169 26Z'];
const u='M203 52C201 70 200 100 218 100C233 100 239 82 240 52C239 70 239 90 244 100';
const l='M264 15C262 44 260 70 262 88C263 98 269 102 276 98';
const e='M290 78C304 79 325 75 323 62C320 47 294 47 290 74C287 95 309 109 327 92';
const ac='M311 36C316 31 320 26 324 19';
const st=(w,c)=>`fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const pp=a=>a.map(d=>`<path d="${d}"/>`).join('');
const post=(w,c,f,sol)=>`<g ${st(w,c)}>${pp([...P,o,s])}<g transform="translate(8 0)">${leaves.map(d=>`<path d="${d}" fill="${f}" ${sol?'stroke="none"':`stroke-width="${w*.8}"`}/>`).join('')}${pp([tS])}</g><g transform="translate(13 0)">${pp([u,l,e,ac])}</g></g>`;
const ya=(w,c)=>`<g ${st(w,c)}><path d="${Y}"/><path d="${a}"/></g>`;
exports.A={
 linea:(h,c=T,f=M)=>`<svg style="height:${h}px;display:block" viewBox="-2 -4 495 138" role="img" aria-label="Ya postulé">${ya(6.6,c)}<g transform="translate(146 0)">${post(6.6,c,f,h<60)}</g></svg>`,
 pila:(wd,c=T,f=M)=>`<svg style="width:${wd}px;display:block;margin:auto" viewBox="-4 14 354 222" role="img" aria-label="Ya postulé"><g transform="translate(78 0)">${ya(8.4,c)}</g><g transform="translate(0 126)">${post(8.4,c,f,true)}</g></svg>`,
 icono:(px,c='#fff',f='#cbbcee',bg='#46337a')=>`<svg width="${px}" height="${px}" viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="${bg}"/><g ${st(px<24?9:7,c)}><path d="M17 34C20 23 29 24 31 34C33 45 34 54 42 54C51 54 56 42 58 26C57 48 57 62 52 74C47 85 35 86 30 77"/><path d="M58 28C68 17 86 22 84 36C82 49 69 52 58 49"/></g></svg>`};
// ---- Fraunces + ramita (B)
const tB=(c,f,sol)=>`<svg viewBox="0 0 42 100" style="height:1em;width:.42em;vertical-align:-.2em;margin:0 .025em 0 .055em;overflow:visible" aria-hidden="true"><g stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><path fill="${f}" ${sol?'stroke="none"':'stroke-width="3.6"'} d="M19 43C9 43 2 37 0 28C10 26 18 32 19 43ZM19 43C20 31 29 24 41 25C39 37 31 43 19 43ZM20 22C13 16 14 7 20.500 0C27 7 27 16 20 22Z"/><path fill="none" stroke-width="8.4" d="M20 24C19 40 18.500 54 19 65C19.500 77 28 81 37 74"/></g></svg>`;
const F=(px,c,h)=>`<span style="font:400 ${px}px/1 Fraunces,Georgia,serif;font-variation-settings:'SOFT' 100,'WONK' 0;color:${c};white-space:nowrap;letter-spacing:-.005em">${h}</span>`;
exports.B={
 linea:(h,c=T,f=M)=>F(h*.8,c,`Ya pos${tB(c,f,h<60)}ulé`),
 pila:(wd,c=T,f=M)=>`<span style="display:block;text-align:center;line-height:1">${F(wd*.295,c,'Ya')}<br>${F(wd*.295,c,`pos${tB(c,f,true)}ulé`)}</span>`,
 icono:(px,c='#fff',f='#cbbcee',bg='#46337a')=>`<svg width="${px}" height="${px}" viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="${bg}"/><g transform="translate(28 10) scale(1.02 .98)" stroke-linecap="round" stroke-linejoin="round"><path fill="${f}" d="M19 45C6 45 -3 38 -5 26C8 24 18 32 19 45ZM19 45C20 30 32 22 47 23C45 38 34 45 19 45ZM20 23C11 16 12 7 20 0C28 7 28 16 20 23Z"/><path fill="none" stroke="${c}" stroke-width="${px<24?10:8}" d="M20 24C19 40 18.500 52 19 62C20 77 30 81 40 73"/></g></svg>`};
// ---- Fraunces + tilde hoja (C)
const eC=(c,f,sol)=>`<span style="position:relative">e<svg viewBox="0 0 30 30" style="position:absolute;left:.15em;top:.13em;height:.27em;width:.27em;overflow:visible" aria-hidden="true"><path d="M3 28C1 14 10 3 28 1C28 18 18 29 3 28Z" fill="${f}" stroke="${sol?'none':c}" stroke-width="4" stroke-linejoin="round"/></svg></span>`;
exports.C={
 linea:(h,c=T,f=M)=>F(h*.8,c,`Ya postul${eC(c,f,h<60)}`),
 pila:(wd,c=T,f=M)=>`<span style="display:block;text-align:center;line-height:1">${F(wd*.295,c,'Ya')}<br>${F(wd*.295,c,`postul${eC(c,f,true)}`)}</span>`,
 icono:(px,c='#fff',f='#cbbcee',bg='#46337a')=>`<svg width="${px}" height="${px}" viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="${bg}"/><path fill="none" stroke="${c}" stroke-width="${px<24?11:9}" stroke-linecap="round" d="M27 64C42 64 72 63 71 53C69 37 32 36 27 61C24 84 53 92 72 76"/><path d="M45 32C44 19 54 10 71 9C71 24 61 33 45 32Z" fill="${f}"/></svg>`};
