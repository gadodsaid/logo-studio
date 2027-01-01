
'use strict';
/* صانع الشعارات (Logo Studio — استوديو الشعارات): كل الرسوم SVG أصلية داخل الكود */
const $ = s => document.querySelector(s);
const esc = s => String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

const ELEMENTS = [
  {id:'cross', name:'صليب'}, {id:'book', name:'كتاب مقدس مفتوح'}, {id:'dove', name:'حمامة'},
  {id:'flame', name:'لهب'}, {id:'olive', name:'غصن زيتون'}, {id:'rays', name:'نور وشعاع'},
  {id:'fish', name:'سمكة'}, {id:'stone', name:'حجر وصخرة'}, {id:'church', name:'كنيسة'},
  {id:'heart', name:'قلب'}, {id:'hands', name:'يدان مصليتان'}
];
const STYLES = [
  {id:'modern', name:'حديث بسيط'}, {id:'classic', name:'كلاسيكي'}, {id:'gold', name:'ذهبي فاخر'},
  {id:'playful', name:'ملون مرح'}, {id:'mono', name:'أحادي'}
];
const PALETTES = [
  {id:'navy-gold', name:'كحلي وذهبي', p:'#123a5c', s:'#c9a227', a:'#e8c766'},
  {id:'green-gold', name:'أخضر وذهبي', p:'#0d6b3f', s:'#c9a227', a:'#7fc8a9'},
  {id:'wine', name:'عنابي وكريمي', p:'#6d1f2c', s:'#c98a2d', a:'#e8d5b5'},
  {id:'royal', name:'بنفسجي ملكي', p:'#3d2a6b', s:'#c9a227', a:'#9d8bd4'},
  {id:'teal', name:'فيروزي', p:'#0b5e63', s:'#e0a526', a:'#6fc3c9'},
  {id:'earth', name:'ترابي دافئ', p:'#6b4226', s:'#b07d3c', a:'#d9b98a'},
  {id:'sky', name:'سماوي', p:'#1c5d99', s:'#f2b134', a:'#8fc1e9'},
  {id:'black', name:'أسود وفضي', p:'#1a1a1a', s:'#8a8f98', a:'#c9ccd1'}
];
const BGS = [
  {id:'transparent', name:'شفافة'}, {id:'white', name:'بيضاء'},
  {id:'dark', name:'داكنة'}, {id:'colored', name:'ملونة'}
];
const FRAMES = [
  {id:'none', name:'بلا إطار'}, {id:'circle', name:'دائرة'},
  {id:'shield', name:'درع'}, {id:'rounded', name:'مربع مستدير'}
];
const EXAMPLES = [
  {label:'حجارة حية — Living Stones', ar:'حجارة حية', en:'Living Stones', tag:'نحو خدمة أفضل', els:['stone','cross','rays']},
  {label:'Our Brothers in Syria', ar:'إخوتنا في سوريا', en:'Our Brothers in Syria', tag:'', els:['cross','dove','olive']},
  {label:'خدمة الحصاد', ar:'خدمة الحصاد', en:'Harvest Ministry', tag:'', els:['olive','flame','book']},
  {label:'نحو خدمة أفضل — SRS', ar:'نحو خدمة أفضل', en:'SRS', tag:'', els:['cross','book','rays']}
];

const state = {
  ar:'', en:'', tag:'',
  els:new Set(['cross','book']),
  style:'modern', palette:'navy-gold', custom:null,
  bg:'transparent', frame:'circle',
  designs:[], current:null, view:'home',
  edit:{p:null,s:null,a:null,size:520,pos:'below'}
};

/* ---------- تحليل الاسم الذكي ---------- */
function wordsOf(str){ return String(str||'').trim().split(/\s+/).filter(Boolean); }
function arInitials(ar){ return wordsOf(ar).map(w=>w.replace(/^(ال)/,'').charAt(0)).filter(Boolean); }
function enInitials(en){
  return wordsOf(en).filter(w=>!/^(in|of|the|and|for|to|a|an)$/i.test(w)).map(w=>w.charAt(0).toUpperCase());
}
function analyze(){
  const arW = wordsOf(state.ar), enW = wordsOf(state.en);
  const ai = arInitials(state.ar), ei = enInitials(state.en);
  return {
    arW, enW, ai, ei,
    monoAr: ai.slice(0,3).join(''),
    monoEn: ei.slice(0,4).join('') || (state.en.trim() ? state.en.trim().charAt(0).toUpperCase() : ''),
    firstAr: ai[0]||'', secondAr: ai[1]||'',
    bigLetter: ei[0] || ai[0] || '✝',
    restEn: enW.slice(1).join(' '),
    restAr: arW.slice(1).join(' ')
  };
}
function palette(){
  if(state.custom) return state.custom;
  const base = PALETTES.find(x=>x.id===state.palette) || PALETTES[0];
  let p=base.p, s=base.s, a=base.a;
  if(state.style==='gold'){ p='#8a6d1a'; s='#c9a227'; a='#e8c766'; }
  if(state.style==='mono'){ s=p; a=p; }
  if(state.style==='playful'){ a=base.s; }
  return {p,s,a};
}
function bgFill(pal){
  if(state.bg==='white') return '#ffffff';
  if(state.bg==='dark') return '#10243a';
  if(state.bg==='colored') return pal.p;
  return null;
}
function onDark(){ return state.bg==='dark' || state.bg==='colored'; }

/* ---------- عناصر كنسية SVG أصلية (مربع 100x100 حول الأصل) ---------- */
function elementSVG(id, c, c2){
  c2 = c2 || c;
  switch(id){
    case 'cross': return `<path d="M-9,-46 H9 V-20 H34 V-4 H9 V46 H-9 V-4 H-34 V-20 H-9 Z" fill="${c}"/>`;
    case 'book': return `<path d="M0,-30 C-16,-42 -34,-44 -48,-38 V34 C-34,28 -16,30 0,42 C16,30 34,28 48,34 V-38 C34,-44 16,-42 0,-30 Z" fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round"/><path d="M0,-30 V42" stroke="${c}" stroke-width="5"/><path d="M-38,-24 C-26,-28 -14,-27 -6,-21 M-38,-8 C-26,-12 -14,-11 -6,-5 M38,-24 C26,-28 14,-27 6,-21 M38,-8 C26,-12 14,-11 6,-5" stroke="${c2}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    case 'dove': return `<path d="M-44,18 C-30,-6 -6,-20 22,-22 L44,-34 L36,-14 C46,-2 40,16 22,26 C2,37 -28,34 -44,18 Z" fill="${c}"/><path d="M-8,-14 C4,-30 24,-38 40,-36 C30,-22 14,-12 -2,-8 Z" fill="${c2}"/><circle cx="30" cy="-20" r="3.4" fill="#fff"/><path d="M-44,18 L-56,34 M-34,26 L-42,42" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`;
    case 'flame': return `<path d="M0,-50 C14,-28 34,-14 34,12 C34,34 19,48 0,48 C-19,48 -34,34 -34,12 C-34,-4 -24,-14 -16,-26 C-14,-14 -8,-8 -3,-6 C-6,-22 -4,-38 0,-50 Z" fill="${c}"/><path d="M0,-8 C8,4 15,10 15,22 C15,33 8,40 0,40 C-8,40 -15,33 -15,22 C-15,10 -7,3 0,-8 Z" fill="${c2}"/>`;
    case 'olive': return `<path d="M-38,44 C-20,10 8,-24 42,-44" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>` +
      [[-26,22,-50],[ -8,2,-55],[12,-18,-55],[30,-34,-50]].map(([x,y,r])=>`<ellipse cx="${x-12}" cy="${y-8}" rx="17" ry="8" fill="${c2}" transform="rotate(${r} ${x-12} ${y-8})"/><ellipse cx="${x+10}" cy="${y+4}" rx="17" ry="8" fill="${c}" transform="rotate(${r+95} ${x+10} ${y+4})"/>`).join('') +
      `<circle cx="-14" cy="30" r="8" fill="${c}"/><circle cx="16" cy="-6" r="8" fill="${c}"/>`;
    case 'rays': return Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180;const x1=Math.cos(a)*22,y1=Math.sin(a)*22,x2=Math.cos(a)*48,y2=Math.sin(a)*48;return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${i%2?c2:c}" stroke-width="7" stroke-linecap="round"/>`;}).join('') + `<circle r="17" fill="${c2}"/>`;
    case 'fish': return `<path d="M-52,0 C-28,-30 18,-34 52,0 C18,34 -28,30 -52,0 Z" fill="none" stroke="${c}" stroke-width="8" stroke-linejoin="round"/><path d="M52,0 L40,-22 M52,0 L40,22" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle cx="-30" cy="-6" r="5" fill="${c2}"/>`;
    case 'stone': return `<path d="M-46,34 L-38,-18 L-8,-44 L30,-36 L48,-4 L40,34 Z" fill="${c}"/><path d="M-38,-18 L-4,2 L30,-36 M-4,2 L-8,34 M-4,2 L40,34" stroke="${c2}" stroke-width="4" fill="none" opacity=".65"/>`;
    case 'church': return `<path d="M-40,46 V-2 L0,-30 L40,-2 V46 Z" fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round"/><path d="M0,-30 V-52 M-9,-44 H9" stroke="${c2}" stroke-width="7" stroke-linecap="round"/><path d="M-11,46 V18 a11,11 0 0 1 22,0 V46" fill="${c2}"/><circle cx="0" cy="-8" r="7" fill="${c}"/>`;
    case 'heart': return `<path d="M0,44 C-46,14 -52,-12 -38,-30 C-26,-45 -6,-42 0,-26 C6,-42 26,-45 38,-30 C52,-12 46,14 0,44 Z" fill="${c}"/><path d="M-4,-24 H4 V-14 H14 V-6 H4 V16 H-4 V-6 H-14 V-14 H-4 Z" fill="${c2}"/>`;
    case 'hands': return `<path d="M-8,48 C-30,30 -40,8 -36,-22 C-35,-32 -24,-34 -20,-24 L-14,-8 V-38 C-14,-47 -4,-47 -4,-38 V14 C-4,28 -5,38 -8,48 Z" fill="${c}"/><path d="M8,48 C30,30 40,8 36,-22 C35,-32 24,-34 20,-24 L14,-8 V-38 C14,-47 4,-47 4,-38 V14 C4,28 5,38 8,48 Z" fill="${c2}"/>`;
    default: return elementSVG('cross', c, c2);
  }
}
function elAt(id,x,y,scale,c,c2){ return `<g transform="translate(${x},${y}) scale(${scale})">${elementSVG(id,c,c2)}</g>`; }

/* ---------- نصوص الشعار ---------- */
const FONT_AR = "'Amiri','Cairo',serif";
const FONT_UI = "'Cairo',system-ui,sans-serif";
function nameBlock(cx, y, pal, opts){
  opts = opts || {};
  const ink = onDark() ? '#ffffff' : pal.p;
  const sub = onDark() ? pal.a : pal.s;
  let size = opts.size || 54;
  const longest = Math.max(state.ar.trim().length, state.en.trim().length);
  if(longest > 22) size = Math.round(size*0.62); else if(longest > 15) size = Math.round(size*0.8);
  let out = '', yy = y;
  if(state.ar.trim()){ out += `<text x="${cx}" y="${yy}" text-anchor="middle" font-family="${FONT_AR}" font-weight="700" font-size="${size}" fill="${ink}">${esc(state.ar.trim())}</text>`; yy += size*0.92; }
  if(state.en.trim()){ out += `<text x="${cx}" y="${yy}" text-anchor="middle" font-family="${FONT_UI}" font-weight="700" font-size="${Math.round(size*0.52)}" letter-spacing="3" fill="${sub}">${esc(state.en.trim().toUpperCase())}</text>`; yy += size*0.72; }
  if(state.tag.trim()){ out += `<line x1="${cx-70}" y1="${yy-16}" x2="${cx-16}" y2="${yy-16}" stroke="${pal.s}" stroke-width="3"/><circle cx="${cx}" cy="${yy-16}" r="4" fill="${pal.s}"/><line x1="${cx+16}" y1="${yy-16}" x2="${cx+70}" y2="${yy-16}" stroke="${pal.s}" stroke-width="3"/><text x="${cx}" y="${yy+22}" text-anchor="middle" font-family="${FONT_UI}" font-size="${Math.round(size*0.46)}" fill="${ink}" opacity=".85">${esc(state.tag.trim())}</text>`; }
  return out;
}
function frameSVG(pal){
  const ink = onDark() ? pal.a : pal.s;
  if(state.frame==='circle') return `<circle cx="300" cy="262" r="196" fill="none" stroke="${ink}" stroke-width="5"/><circle cx="300" cy="262" r="178" fill="none" stroke="${ink}" stroke-width="2" opacity=".6"/>`;
  if(state.frame==='shield') return `<path d="M300,58 L472,116 V300 C472,410 396,472 300,508 C204,472 128,410 128,300 V116 Z" fill="none" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>`;
  if(state.frame==='rounded') return `<rect x="118" y="66" width="364" height="392" rx="52" fill="none" stroke="${ink}" stroke-width="5"/>`;
  return '';
}
function svgDoc(inner, pal, w, h){
  w = w||600; h = h||600;
  const bg = bgFill(pal);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(state.ar||state.en||'شعار')}">` +
    `<defs><linearGradient id="gld" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${pal.a}"/><stop offset=".55" stop-color="${pal.s}"/><stop offset="1" stop-color="${pal.p}"/></linearGradient></defs>` +
    (bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : '') + inner + `</svg>`;
}
function pickEl(i){
  const list = [...state.els];
  if(!list.length) return 'cross';
  return list[i % list.length];
}

/* ---------- 12 تصميمًا مختلفًا ---------- */
function generateDesigns(){
  const A = analyze(), pal = palette();
  const ink = onDark() ? '#ffffff' : pal.p;
  const gold = state.style==='gold' ? 'url(#gld)' : pal.s;
  const serif = state.style==='classic' || state.style==='gold';
  const monoFont = serif ? FONT_AR : FONT_UI;
  const D = [];
  const add = (name, desc, inner) => D.push({name, desc, svg: svgDoc(inner, pal)});

  /* 1 مونوغرام حروف مدموجة */
  add('مونوغرام مدموج','حروف الاسم الأولى متداخلة في رمز واحد',
    frameSVG(pal) +
    `<text x="262" y="330" text-anchor="middle" font-family="${monoFont}" font-weight="900" font-size="215" fill="${ink}">${esc(A.monoEn.charAt(0)||A.firstAr)}</text>` +
    `<text x="352" y="330" text-anchor="middle" font-family="${monoFont}" font-weight="900" font-size="215" fill="${gold}" opacity=".88">${esc(A.monoEn.charAt(1)||A.secondAr||A.monoEn.charAt(0))}</text>` +
    (A.monoEn.length>2 ? `<text x="300" y="410" text-anchor="middle" font-family="${FONT_UI}" font-weight="800" font-size="44" letter-spacing="10" fill="${ink}">${esc(A.monoEn.slice(2))}</text>` : '') +
    elAt(pickEl(0),300,128,0.62,pal.s,pal.a) + nameBlock(300,528,pal,{size:50}));

  /* 2 حرف عربي داخل حجر */
  add('حرف في حجر','أول حرف من الاسم منحوتًا في صخرة',
    `<path d="M150,420 L178,190 L300,105 L438,150 L468,330 L420,440 L205,452 Z" fill="${pal.p}"/>` +
    `<path d="M178,190 L300,300 L438,150 M300,300 L285,448 M300,300 L420,440" stroke="${pal.a}" stroke-width="5" fill="none" opacity=".55"/>` +
    `<text x="300" y="385" text-anchor="middle" font-family="${FONT_AR}" font-weight="700" font-size="215" fill="${onDark()?'#fff':pal.a}">${esc(A.firstAr||A.bigLetter)}</text>` +
    elAt('cross',300,150,0.5,pal.a,pal.s) + nameBlock(300,528,pal,{size:50}));

  /* 3 صليب مدمج بحرف */
  add('صليب وحرف','الصليب يعانق أول حرف من الاسم',
    frameSVG(pal) + elAt('cross',300,262,2.5,pal.p,pal.s) +
    `<text x="300" y="345" text-anchor="middle" font-family="${monoFont}" font-weight="900" font-size="150" fill="${pal.a}" stroke="${pal.p}" stroke-width="2">${esc(A.bigLetter)}</text>` +
    nameBlock(300,528,pal,{size:50}));

  /* 4 كتاب مفتوح يخرج منه نور وحروف */
  add('كتاب ونور','من الكتاب المفتوح يصعد النور والحروف',
    elAt('rays',300,150,1.15,pal.s,pal.a) +
    `<text x="300" y="185" text-anchor="middle" font-family="${monoFont}" font-weight="900" font-size="86" fill="${ink}">${esc(A.monoEn||A.monoAr)}</text>` +
    elAt('book',300,345,2.35,pal.p,pal.s) + nameBlock(300,528,pal,{size:50}));

  /* 5 عنصر فوق الحروف */
  add('رمز فوق الحروف','العنصر الكنسي يظلّل حروف الاسم',
    frameSVG(pal) + elAt(pickEl(1),300,205,1.55,pal.p,pal.s) +
    `<text x="300" y="415" text-anchor="middle" font-family="${monoFont}" font-weight="900" font-size="118" letter-spacing="6" fill="${gold}">${esc(A.monoEn||A.monoAr)}</text>` +
    nameBlock(300,528,pal,{size:48}));

  /* 6 شارة دائرية بنص حولها */
  add('شارة دائرية','الاسم يدور حول الرمز كختم رسمي',
    `<defs><path id="circ" d="M300,300 m-205,0 a205,205 0 1,1 410,0 a205,205 0 1,1 -410,0"/></defs>` +
    `<circle cx="300" cy="300" r="238" fill="none" stroke="${pal.s}" stroke-width="6"/><circle cx="300" cy="300" r="160" fill="none" stroke="${pal.s}" stroke-width="3"/>` +
    `<text font-family="${FONT_UI}" font-weight="800" font-size="40" letter-spacing="5" fill="${ink}"><textPath href="#circ">${esc((state.en.trim()||state.ar.trim()).toUpperCase())} ✦ ${esc(state.ar.trim())} ✦ </textPath></text>` +
    elAt(pickEl(2),300,268,1.5,pal.p,pal.s) +
    `<text x="300" y="415" text-anchor="middle" font-family="${monoFont}" font-weight="900" font-size="64" fill="${gold}">${esc(A.monoEn||A.monoAr)}</text>`);

  /* 7 حرف كبير يحتوي بقية الكلمات */
  add('حرف يحتوي الكلمات','أول حرف ضخم وبقية الاسم في قلبه',
    `<text x="300" y="455" text-anchor="middle" font-family="${monoFont}" font-weight="900" font-size="430" fill="${pal.p}" opacity=".94">${esc(A.bigLetter)}</text>` +
    elAt(pickEl(0),300,168,0.72,pal.a,pal.s) +
    `<rect x="150" y="300" width="300" height="86" rx="16" fill="${onDark()?pal.p:'#ffffff'}" opacity=".92"/>` +
    `<text x="300" y="340" text-anchor="middle" font-family="${FONT_AR}" font-weight="700" font-size="42" fill="${ink}">${esc(state.ar.trim())}</text>` +
    (state.en.trim()?`<text x="300" y="374" text-anchor="middle" font-family="${FONT_UI}" font-weight="700" font-size="24" letter-spacing="2" fill="${pal.s}">${esc(state.en.trim().toUpperCase())}</text>`:'') +
    (state.tag.trim()?`<text x="300" y="540" text-anchor="middle" font-family="${FONT_UI}" font-size="30" fill="${ink}">${esc(state.tag.trim())}</text>`:''));

  /* 8 كلمات متداخلة */
  const w1 = A.enW[0] || A.arW[0] || '', w2 = A.enW.slice(1).join(' ') || A.arW.slice(1).join(' ');
  add('كلمات متداخلة','كلمات الاسم تتشابك كحجر فوق حجر',
    elAt(pickEl(1),300,140,0.95,pal.s,pal.a) +
    `<text x="300" y="300" text-anchor="middle" font-family="${monoFont}" font-weight="900" font-size="104" fill="${ink}">${esc(w1)}</text>` +
    `<text x="300" y="392" text-anchor="middle" font-family="${monoFont}" font-weight="900" font-size="104" fill="${gold}" opacity=".92">${esc(w2||A.monoAr)}</text>` +
    (state.ar.trim() && A.enW.length ? `<text x="300" y="478" text-anchor="middle" font-family="${FONT_AR}" font-weight="700" font-size="56" fill="${ink}">${esc(state.ar.trim())}</text>` : '') +
    (state.tag.trim()?`<text x="300" y="540" text-anchor="middle" font-family="${FONT_UI}" font-size="30" fill="${pal.s}">${esc(state.tag.trim())}</text>`:nameBlock(300,548,pal,{size:1})));

  /* 9 إكليل غصن زيتون */
  add('إكليل السلام','غصنا زيتون يحتضنان الرمز والحروف',
    `<g transform="translate(300,272) scale(2.5)">${elementSVG('olive',pal.p,pal.s)}</g>` +
    `<g transform="translate(300,272) scale(-2.5,2.5)">${elementSVG('olive',pal.p,pal.s)}</g>` +
    elAt(pickEl(0),300,240,1.25,pal.s,pal.a) +
    `<text x="300" y="392" text-anchor="middle" font-family="${monoFont}" font-weight="900" font-size="72" letter-spacing="5" fill="${ink}">${esc(A.monoEn||A.monoAr)}</text>` +
    nameBlock(300,528,pal,{size:50}));

  /* 10 حديث بسيط: رمز واسم بجانبه */
  add('حديث بسيط','رمز نظيف والاسم بجانبه بخط واضح',
    `<rect x="70" y="150" width="210" height="210" rx="52" fill="${pal.p}"/>` +
    elAt(pickEl(0),175,255,1.35,'#ffffff',pal.a) +
    `<text x="520" y="245" text-anchor="end" font-family="${FONT_AR}" font-weight="700" font-size="62" fill="${ink}">${esc(state.ar.trim()||state.en.trim())}</text>` +
    (state.en.trim()?`<text x="520" y="305" text-anchor="end" font-family="${FONT_UI}" font-weight="700" font-size="30" letter-spacing="2" fill="${pal.s}">${esc(state.en.trim().toUpperCase())}</text>`:'') +
    `<line x1="320" y1="335" x2="520" y2="335" stroke="${pal.s}" stroke-width="5" stroke-linecap="round"/>` +
    (state.tag.trim()?`<text x="520" y="390" text-anchor="end" font-family="${FONT_UI}" font-size="30" fill="${ink}" opacity=".8">${esc(state.tag.trim())}</text>`:''), 600, 520);

  /* 11 ذهبي كلاسيكي مزخرف */
  add('ذهبي مهيب','إطار مزخرف ورمز ذهبي يليق بالخدمة',
    `<circle cx="300" cy="258" r="200" fill="none" stroke="url(#gld)" stroke-width="10"/>` +
    `<circle cx="300" cy="258" r="176" fill="none" stroke="url(#gld)" stroke-width="3"/>` +
    Array.from({length:24},(_,i)=>{const a=i*15*Math.PI/180;return `<circle cx="${(300+Math.cos(a)*188).toFixed(1)}" cy="${(258+Math.sin(a)*188).toFixed(1)}" r="4" fill="${pal.s}"/>`;}).join('') +
    elAt(pickEl(2),300,225,1.45,'url(#gld)',pal.a) +
    `<text x="300" y="392" text-anchor="middle" font-family="${FONT_AR}" font-weight="700" font-size="58" fill="${ink}">${esc(A.monoAr||A.monoEn)}</text>` +
    nameBlock(300,528,pal,{size:50}));

  /* 12 مرح ملون: أحجار متراكبة بالحروف */
  const cols=[pal.p,pal.s,pal.a];
  const letters=(A.monoEn||A.monoAr||'✝').split('').slice(0,4);
  add('أحجار حية ملونة','كل حرف حجر حيّ فوق الآخر',
    letters.map((L,i)=>{
      const x=300+(i-(letters.length-1)/2)*118, y=330-(i%2)*46;
      return `<path d="M${x-58},${y+58} L${x-46},${y-34} L${x+6},${y-62} L${x+54},${y-26} L${x+58},${y+58} Z" fill="${cols[i%3]}"/>`+
      `<text x="${x}" y="${y+34}" text-anchor="middle" font-family="${monoFont}" font-weight="900" font-size="76" fill="#ffffff">${esc(L)}</text>`;
    }).join('') +
    elAt(pickEl(0),300,140,0.9,pal.s,pal.a) + nameBlock(300,528,pal,{size:50}));

  return D;
}

/* ---------- الواجهة ---------- */
function chipGroup(items, isOn, attr){
  return `<div class="chips">` + items.map(it =>
    `<button type="button" class="chip${isOn(it.id)?' on':''}" data-${attr}="${it.id}" aria-pressed="${isOn(it.id)}">${it.sw?`<span class="sw" style="background:${it.sw}"></span>`:''}${esc(it.name)}</button>`
  ).join('') + `</div>`;
}
function topbar(back){
  $('#topbar').innerHTML =
    (back ? `<button class="backbtn" id="backBtn" type="button">رجوع ←</button>` : '') +
    `<div class="brand">صانع الشعارات<small>LOGO STUDIO · استوديو الشعارات</small><small>فكرة Samuel Samaan</small></div><div class="spacer"></div>` +
    `<div style="font-size:26px" aria-hidden="true">✝</div>`;
  const b = $('#backBtn');
  if(b) b.addEventListener('click', goBack);
}
function goBack(){
  if(state.view==='editor') renderResults(true);
  else renderHome(true);
}
let navReady=false;
function pushNav(view){
  try{
    if(!navReady){ history.replaceState({view:'home'},''); navReady=true; }
    if(!history.state || history.state.view!==view) history.pushState({view},'');
  }catch(e){}
}
window.addEventListener('popstate', ()=>{
  if(state.view==='editor') renderResults(true);
  else if(state.view==='results') renderHome(true);
});
function toast(msg){
  let t = $('.toast');
  if(!t){ t=document.createElement('div'); t.className='toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 2600);
}

function renderHome(fromBack){
  state.view='home'; if(!fromBack) pushNav('home'); topbar(false);
  $('#app').innerHTML = `
  <section class="hero"><h1>شعار فيه فن، مو بس كلمة</h1>
  <p>اكتب اسم الخدمة، وبيندمج أول حرف من كل كلمة مع عناصر كنسية في رمز واحد لافت للنظر، وبـ12 تصميمًا مختلفًا تختار منها وتعدّل وتنزّل.</p></section>
  <section class="card"><h2>أمثلة جاهزة للتجربة بضغطة</h2>
    <div class="examples">${EXAMPLES.map((e,i)=>`<button type="button" class="exbtn" data-ex="${i}">${esc(e.label)}</button>`).join('')}</div>
  </section>
  <section class="card"><h2>اسم الشعار</h2>
    <label class="f" for="inAr">الاسم بالعربية</label>
    <input type="text" id="inAr" placeholder="مثال: حجارة حية" value="${esc(state.ar)}">
    <label class="f" for="inEn">الاسم بالإنجليزية (اختياري)</label>
    <input type="text" id="inEn" placeholder="Example: Living Stones" value="${esc(state.en)}" dir="ltr" style="text-align:left">
    <label class="f" for="inTag">عبارة تحت الشعار (اختياري)</label>
    <input type="text" id="inTag" placeholder="مثال: نحو خدمة أفضل" value="${esc(state.tag)}">
    <div class="err" id="err"></div>
  </section>
  <section class="card"><h2>العناصر الكنسية (اختر واحدًا أو أكثر)</h2>
    ${chipGroup(ELEMENTS, id=>state.els.has(id), 'el')}
  </section>
  <section class="card"><h2>الأسلوب</h2>${chipGroup(STYLES, id=>state.style===id, 'style')}</section>
  <section class="card"><h2>لوحة الألوان</h2>
    ${chipGroup(PALETTES.map(p=>({id:p.id,name:p.name,sw:p.p})), id=>state.palette===id && !state.custom, 'pal')}
    <label class="f" for="customColor">أو لون مخصص</label>
    <input type="color" id="customColor" value="${state.custom?state.custom.p:'#123a5c'}" style="width:120px;height:48px;border:2px solid var(--line);border-radius:12px;background:#fff;cursor:pointer;padding:4px">
  </section>
  <section class="card"><h2>الخلفية</h2>${chipGroup(BGS, id=>state.bg===id, 'bg')}</section>
  <section class="card"><h2>شكل الإطار</h2>${chipGroup(FRAMES, id=>state.frame===id, 'frame')}</section>
  <button class="bigbtn" id="makeBtn" type="button">✦ اصنع شعارات</button>
  <p class="note">كل الرسوم أشكال أصلية داخل التطبيق، ويعمل دون إنترنت بعد أول فتح.</p>`;

  const bind = (id, key) => { const el=$(id); el.addEventListener('input', ()=>{ state[key]=el.value; }); };
  bind('#inAr','ar'); bind('#inEn','en'); bind('#inTag','tag');
  document.querySelectorAll('[data-ex]').forEach(b=>b.addEventListener('click',()=>{
    const e = EXAMPLES[+b.dataset.ex];
    state.ar=e.ar; state.en=e.en; state.tag=e.tag; state.els=new Set(e.els);
    renderHome(); toast('تعبّى المثال، اضغط «اصنع شعارات»');
  }));
  document.querySelectorAll('[data-el]').forEach(b=>b.addEventListener('click',()=>{
    const id=b.dataset.el;
    if(state.els.has(id)) state.els.delete(id); else state.els.add(id);
    b.classList.toggle('on', state.els.has(id)); b.setAttribute('aria-pressed', state.els.has(id));
  }));
  const single = (attr, fn) => document.querySelectorAll(`[data-${attr}]`).forEach(b=>b.addEventListener('click',()=>{
    fn(b.dataset[attr]);
    document.querySelectorAll(`[data-${attr}]`).forEach(x=>{ x.classList.toggle('on', x===b); x.setAttribute('aria-pressed', x===b); });
  }));
  single('style', v=>state.style=v);
  single('pal', v=>{ state.palette=v; state.custom=null; });
  single('bg', v=>state.bg=v);
  single('frame', v=>state.frame=v);
  $('#customColor').addEventListener('input', e=>{
    const p=e.target.value;
    state.custom={p, s:shade(p,45), a:shade(p,95)};
    document.querySelectorAll('[data-pal]').forEach(x=>x.classList.remove('on'));
  });
  $('#makeBtn').addEventListener('click', make);
  window.scrollTo(0,0);
}
function shade(hex, amt){
  const n=parseInt(hex.slice(1),16);
  const f=v=>Math.max(0,Math.min(255,v+amt));
  return '#'+[f(n>>16),f((n>>8)&255),f(n&255)].map(v=>v.toString(16).padStart(2,'0')).join('');
}
function make(){
  state.ar=$('#inAr').value; state.en=$('#inEn').value; state.tag=$('#inTag').value;
  if(!state.ar.trim() && !state.en.trim()){
    const e=$('#err'); e.textContent='اكتب اسم الشعار بالعربية أو بالإنجليزية أولًا.'; e.style.display='block';
    $('#inAr').focus(); return;
  }
  state.designs = generateDesigns();
  renderResults();
}
function renderResults(fromBack){
  state.view='results'; if(!fromBack) pushNav('results'); topbar(true);
  $('#app').innerHTML = `
  <section class="hero"><h1>12 تصميمًا لشعارك</h1>
  <p>اضغط أي تصميم لتشوفه كبيرًا وتعدّل ألوانه وتنزّله بدقة عالية.</p></section>
  <div class="grid">${state.designs.map((d,i)=>`
    <div class="tile" data-tile="${i}" role="button" tabindex="0" aria-label="${esc(d.name)}">
      <div class="art">${d.svg}</div>
      <div class="tname">${esc(d.name)}</div><div class="tdesc">${esc(d.desc)}</div>
    </div>`).join('')}</div>
  <div class="actions"><button class="btn alt" id="againBtn" type="button">تعديل الاسم والخيارات</button></div>`;
  document.querySelectorAll('[data-tile]').forEach(t=>{
    const open=()=>openEditor(+t.dataset.tile);
    t.addEventListener('click', open);
    t.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(); } });
  });
  $('#againBtn').addEventListener('click', renderHome);
  window.scrollTo(0,0);
}

/* ---------- المحرر ---------- */
function openEditor(i){
  state.current = i;
  const pal = palette();
  state.edit = {p:pal.p, s:pal.s, a:pal.a, size:520, pos:'below'};
  renderEditor();
}
function editedSVG(){
  const d = state.designs[state.current];
  const oldPal = palette();
  let svg = d.svg;
  /* استبدال ألوان اللوحة الأصلية بألوان التحرير */
  const pairs = [[oldPal.p,state.edit.p],[oldPal.s,state.edit.s],[oldPal.a,state.edit.a]];
  pairs.forEach(([from,to],idx)=>{
    if(from && to && from.toLowerCase()!==to.toLowerCase()){
      svg = svg.split(from).join('__C'+idx+'__');
    }
  });
  pairs.forEach(([,to],idx)=>{ svg = svg.split('__C'+idx+'__').join(to); });
  if(state.edit.pos==='none'){
    svg = svg.replace(/<text[^>]*y="(?:4[7-9][0-9]|5[0-9][0-9])"[^>]*>.*?<\/text>/g,'');
    svg = svg.replace(/<rect x="150" y="300"[^>]*\/>/,'');
    svg = svg.replace(/<text[^>]*y="(?:340|374)"[^>]*>.*?<\/text>/g,'');
  }
  return svg;
}
function renderEditor(){
  state.view='editor'; pushNav('editor'); topbar(true);
  const d = state.designs[state.current];
  $('#app').innerHTML = `
  <section class="hero"><h1>${esc(d.name)}</h1><p>${esc(d.desc)}</p></section>
  <section class="card previewWrap">
    <div class="preview" id="preview" style="max-width:${state.edit.size}px">${editedSVG()}</div>
  </section>
  <section class="card"><h2>تعديل التصميم</h2>
    <div class="controls">
      <div class="ctl"><label for="cP">اللون الأساسي</label><input type="color" id="cP" value="${state.edit.p}"></div>
      <div class="ctl"><label for="cS">اللون الثاني</label><input type="color" id="cS" value="${state.edit.s}"></div>
      <div class="ctl"><label for="cA">لون الإبراز</label><input type="color" id="cA" value="${state.edit.a}"></div>
      <div class="ctl"><label for="sizeR">حجم المعاينة</label><input type="range" id="sizeR" min="260" max="760" step="10" value="${state.edit.size}"></div>
    </div>
    <label class="f">موضع النص</label>
    ${chipGroup([{id:'below',name:'تحت الرمز'},{id:'none',name:'رمز فقط بلا نص'}], id=>state.edit.pos===id, 'pos')}
    <div class="actions">
      <button class="btn gold" id="dlPng" type="button">تنزيل PNG عالي الدقة</button>
      <button class="btn" id="dlSvg" type="button">تنزيل SVG</button>
      <button class="btn alt" id="shareBtn" type="button">مشاركة / نسخ</button>
    </div>
    <p class="note">PNG بدقة 1024×1024، وSVG قابل للتكبير بلا حدود للطباعة.</p>
  </section>`;
  const refresh=()=>{ $('#preview').innerHTML = editedSVG(); };
  $('#cP').addEventListener('input', e=>{ state.edit.p=e.target.value; refresh(); });
  $('#cS').addEventListener('input', e=>{ state.edit.s=e.target.value; refresh(); });
  $('#cA').addEventListener('input', e=>{ state.edit.a=e.target.value; refresh(); });
  $('#sizeR').addEventListener('input', e=>{ state.edit.size=+e.target.value; $('#preview').style.maxWidth=state.edit.size+'px'; });
  document.querySelectorAll('[data-pos]').forEach(b=>b.addEventListener('click',()=>{
    state.edit.pos=b.dataset.pos;
    document.querySelectorAll('[data-pos]').forEach(x=>x.classList.toggle('on',x===b));
    refresh();
  }));
  $('#dlSvg').addEventListener('click', downloadSVG);
  $('#dlPng').addEventListener('click', downloadPNG);
  $('#shareBtn').addEventListener('click', shareLogo);
  window.scrollTo(0,0);
}
function fileName(ext){
  const base = (state.en.trim()||state.ar.trim()||'logo').replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'') || 'logo';
  return base + '-logo.' + ext;
}
function triggerDownload(url, name){
  const a=document.createElement('a'); a.href=url; a.download=name;
  document.body.appendChild(a); a.click(); a.remove();
}
function downloadSVG(){
  const blob=new Blob([editedSVG()],{type:'image/svg+xml;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  triggerDownload(url, fileName('svg'));
  setTimeout(()=>URL.revokeObjectURL(url),4000);
  toast('نزّل ملف SVG');
}
function svgToPngBlob(size){
  return new Promise((resolve,reject)=>{
    const svg=editedSVG();
    const blob=new Blob([svg],{type:'image/svg+xml;charset=utf-8'});
    const url=URL.createObjectURL(blob);
    const img=new Image();
    img.onload=()=>{
      try{
        const c=document.createElement('canvas'); c.width=size; c.height=size;
        const ctx=c.getContext('2d');
        ctx.drawImage(img,0,0,size,size);
        URL.revokeObjectURL(url);
        if(c.toBlob) c.toBlob(b=>b?resolve(b):reject(new Error('png')),'image/png');
        else reject(new Error('png'));
      }catch(err){ reject(err); }
    };
    img.onerror=()=>{ URL.revokeObjectURL(url); reject(new Error('img')); };
    img.src=url;
  });
}
async function downloadPNG(){
  try{
    const blob=await svgToPngBlob(1024);
    const url=URL.createObjectURL(blob);
    triggerDownload(url, fileName('png'));
    setTimeout(()=>URL.revokeObjectURL(url),4000);
    toast('نزّلت صورة PNG بدقة 1024');
  }catch(e){ toast('تعذّر صنع PNG هنا، جرّب تنزيل SVG'); }
}
async function shareLogo(){
  try{
    const blob=await svgToPngBlob(1024);
    const file=new File([blob], fileName('png'), {type:'image/png'});
    if(navigator.canShare && navigator.canShare({files:[file]})){
      await navigator.share({files:[file], title:'شعار '+(state.ar||state.en)});
      return;
    }
    throw new Error('no-share');
  }catch(e){
    if(e && e.name==='AbortError') return;
    try{
      const blob=await svgToPngBlob(1024);
      if(navigator.clipboard && window.ClipboardItem){
        await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);
        toast('اننسخ الشعار، الصقه وين ما بدك');
        return;
      }
      throw new Error('no-clip');
    }catch(e2){ toast('المشاركة غير متاحة هنا، نزّل PNG وشاركه'); }
  }
}

renderHome();
