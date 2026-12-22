/* DV Christmas Card - app.js: settings, cards, support community, other apps */
'use strict';
/* ===== DV_CFG: paste your Google Apps Script web app URL and bank details here ===== */
var DV_CFG={
  app:'DV Christmas Card',
  org:'Chris Ministries Online Community (CEAM)',
  api:'',
  bank:{number:'YOUR ACCOUNT NUMBER',name:'YOUR ACCOUNT NAME',bank:'YOUR BANK NAME'},
  whatsapp:'YOUR WHATSAPP NUMBER WITH COUNTRY CODE, DIGITS ONLY',
  owner:{name:'YOUR NAME',role:'YOUR ROLE',photo:'',msg:'Wishing you and your family a blessed Christmas and a New Year filled with the peace, joy and favour of God.'},
  /* Paste each app URL between the quotes after u: and it opens immediately. Change n: to the app name. */
  apps:[{n:'App Name 1',u:''},{n:'App Name 2',u:''},{n:'App Name 3',u:''},{n:'App Name 4',u:''},{n:'App Name 5',u:''},{n:'App Name 6',u:''},{n:'App Name 7',u:''},{n:'App Name 8',u:''},{n:'App Name 9',u:''},{n:'App Name 10',u:''}],
  defMsg:'Wishing you peace, joy and a Christmas full of warm, happy moments.',
  accent:'#1877F2',
  accents:[['Blue','#1877F2'],['Red','#C8372D'],['Green','#1F7A4F'],['Gold','#9A6B00'],['Purple','#7B3FE4'],['Teal','#00897B'],['Orange','#D9480F'],['Pink','#D6336C'],['Indigo','#3B5BDB'],['Slate','#455A64']]
};
/* ===== Card art: 12 designs x 3 colour schemes = 36 styles (shared by index.html and admin.html) ===== */
var PAL=[
 {n:'Classic Red',bg:'#c8372d',bg2:'#9f2820',ink:'#fbf1dc',acc:'#f2c14e',a1:'#1f5a43',a2:'#2f7d5b',sn:'#fffaf0',pa:'#9f2820'},
 {n:'Evergreen',bg:'#154a37',bg2:'#0d3226',ink:'#fbf1dc',acc:'#f2c14e',a1:'#2f8f66',a2:'#48b787',sn:'#fffaf0',pa:'#154a37'},
 {n:'Midnight',bg:'#1b3160',bg2:'#0f1d3d',ink:'#eaf2ff',acc:'#9fd3ff',a1:'#2f68ad',a2:'#4f90d6',sn:'#ffffff',pa:'#1b3160'},
 {n:'Ivory Gold',bg:'#f6ead2',bg2:'#eadbb9',ink:'#7a1f1a',acc:'#b8862b',a1:'#8a2b22',a2:'#b84a3c',sn:'#ffffff',pa:'#7a1f1a'},
 {n:'Rose',bg:'#b23a5c',bg2:'#8a2745',ink:'#fff1f3',acc:'#ffd9a0',a1:'#5b1a33',a2:'#7e2a4a',sn:'#ffe3e8',pa:'#8a2745'},
 {n:'Ice',bg:'#dcecf7',bg2:'#bcd8ec',ink:'#12385c',acc:'#2a6fb0',a1:'#2a6fb0',a2:'#5b9bd5',sn:'#ffffff',pa:'#12385c'}];
var DES=[['Christmas Tree','Classic'],['Wreath','Classic'],['Star of Bethlehem','Faith'],['Nativity','Faith'],['Manger','Faith'],['Shepherds','Faith'],['Angel','Faith'],['Candle','Faith'],['Church','Faith'],['Snowman','Playful'],['Snow Village','Snowy'],['Lantern','Snowy']];
var POFF=[0,2,5];
var R='#d94a3a',CR='#fbf1dc',GD='#f2c14e',BR='#6b4226',SK='#f6d9bd';
function dvStyle(id){var d=Math.floor(id/3),k=id%3;return{d:d,p:PAL[(d+POFF[k])%6]}}
function dvStyleName(id){var s=dvStyle(id);return DES[s.d][0]+', '+s.p.n}
var ART=[
function(p){return '<rect x="70" y="160" width="10" height="16" fill="'+BR+'"/><polygon fill="'+p.a1+'" points="75,22 40,82 110,82"/><polygon fill="'+p.a2+'" points="75,47 30,117 120,117"/><polygon fill="'+p.a1+'" points="75,77 20,157 130,157"/><polygon fill="'+GD+'" points="75,2 77.9,9.9 86.4,10.3 79.8,15.6 82.1,23.7 75,19 67.9,23.7 70.2,15.6 63.6,10.3 72.1,9.9"/><circle cx="68" cy="64" r="4" fill="'+GD+'"/><circle cx="86" cy="70" r="4" fill="'+CR+'"/><circle cx="58" cy="100" r="4.5" fill="'+R+'"/><circle cx="92" cy="92" r="4.5" fill="'+GD+'"/><circle cx="76" cy="107" r="4.5" fill="'+CR+'"/><circle cx="50" cy="142" r="5" fill="'+GD+'"/><circle cx="100" cy="138" r="5" fill="'+R+'"/><circle cx="76" cy="130" r="5" fill="'+CR+'"/><circle cx="64" cy="150" r="5" fill="'+R+'"/><circle cx="90" cy="151" r="5" fill="'+GD+'"/><rect x="14" y="160" width="26" height="20" fill="'+R+'"/><rect x="25" y="160" width="4" height="20" fill="'+GD+'"/><rect x="14" y="168" width="26" height="4" fill="'+GD+'"/><rect x="112" y="166" width="24" height="14" fill="'+GD+'"/><rect x="122" y="166" width="4" height="14" fill="'+R+'"/>'},
function(p){return '<circle cx="75" cy="88" r="42" fill="none" stroke="'+p.a1+'" stroke-width="26"/><circle cx="75" cy="88" r="42" fill="none" stroke="'+p.a2+'" stroke-width="12" stroke-dasharray="7 6"/><g fill="'+R+'"><circle cx="114.5" cy="102.4" r="4.5"/><circle cx="48" cy="120.2" r="4.5"/><circle cx="35.5" cy="73.6" r="4.5"/><circle cx="60.6" cy="48.5" r="4.5"/><circle cx="102" cy="55.8" r="4.5"/><circle cx="114.5" cy="73.6" r="4.5"/><circle cx="89" cy="127.5" r="4.5"/></g><g fill="'+GD+'"><circle cx="52" cy="62" r="2.6"/><circle cx="96" cy="44" r="2.6"/><circle cx="118" cy="90" r="2.6"/><circle cx="34" cy="100" r="2.6"/><circle cx="60" cy="130" r="2.6"/></g><g transform="translate(75 133)"><path d="M0 0L-10 24L-3 20L0 5ZM0 0L10 24L3 20L0 5Z" fill="#b3261e"/><ellipse cx="-15" cy="-3" rx="15" ry="8" transform="rotate(-18 -15 -3)" fill="'+R+'"/><ellipse cx="15" cy="-3" rx="15" ry="8" transform="rotate(18 15 -3)" fill="'+R+'"/><circle r="6" fill="#b3261e"/></g>'},
function(p){return '<polygon points="70,100 80,100 114,172 36,172" fill="'+p.acc+'" opacity=".14"/><circle cx="75" cy="62" r="26" fill="'+p.acc+'" opacity=".3"/><polygon fill="'+p.acc+'" points="75,12 80.7,56.3 125,62 80.7,67.7 75,112 69.3,67.7 25,62 69.3,56.3"/><polygon fill="#fff8dc" points="96.2,40.8 81,62 96.2,83.2 75,68 53.8,83.2 69,62 53.8,40.8 75,56"/><g fill="'+p.a1+'"><circle cx="38" cy="150" r="4.5"/><polygon points="30,174 38,156 46,174"/><circle cx="75" cy="146" r="4.5"/><polygon points="67,170 75,152 83,170"/><circle cx="112" cy="150" r="4.5"/><polygon points="104,174 112,156 120,174"/></g>'},
function(p){return '<circle cx="75" cy="128" r="46" fill="'+p.acc+'" opacity=".22"/><rect x="34" y="70" width="82" height="90" fill="'+p.a2+'" opacity=".3"/><polygon points="18,72 75,38 132,72" fill="'+BR+'"/><rect x="26" y="70" width="7" height="90" fill="'+BR+'"/><rect x="117" y="70" width="7" height="90" fill="'+BR+'"/><polygon fill="'+GD+'" points="75,6 78.2,20 92,22 78.2,24 75,38 71.8,24 58,22 71.8,20"/><polygon points="44,160 58,108 72,160" fill="'+p.a1+'"/><circle cx="58" cy="101" r="7" fill="'+SK+'"/><polygon points="96,160 108,106 120,160" fill="'+p.a2+'"/><circle cx="108" cy="99" r="7" fill="'+SK+'"/><polygon points="70,150 82,150 86,160 66,160" fill="'+BR+'"/><ellipse cx="76" cy="148" rx="6" ry="3.5" fill="'+CR+'"/>'},
function(p){return '<circle cx="75" cy="96" r="52" fill="'+p.acc+'" opacity=".2"/><g stroke="'+p.acc+'" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M75 28V46M42 42L52 54M108 42L98 54M24 74L40 80M126 74L110 80"/></g><polygon fill="'+p.acc+'" points="75,0 77.4,8 85,10 77.4,12 75,20 72.6,12 65,10 72.6,8"/><path d="M44 128L30 172M106 128L120 172M50 152H100" stroke="'+BR+'" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M26 108H124L110 140H40Z" fill="'+BR+'"/><path d="M32 108q10-10 20 0t20 0t20 0t20 0t20 0" fill="none" stroke="#e8c060" stroke-width="5" stroke-linecap="round"/><ellipse cx="72" cy="103" rx="26" ry="10" fill="'+CR+'"/><circle cx="102" cy="98" r="9" fill="'+SK+'"/><ellipse cx="102" cy="86" rx="11" ry="3.2" fill="none" stroke="'+GD+'" stroke-width="2.5"/>'},
function(p){return '<polygon fill="'+p.acc+'" points="38,10 40.5,20 50,22 40.5,24 38,34 35.5,24 26,22 35.5,20"/><circle cx="110" cy="30" r="2.2" fill="'+p.acc+'"/><circle cx="96" cy="14" r="1.8" fill="'+p.acc+'"/><polygon points="70,172 78,98 96,98 104,172" fill="'+p.a1+'"/><circle cx="87" cy="86" r="10" fill="'+SK+'"/><path d="M76 84q11-18 22 0z" fill="'+p.a2+'"/><path d="M118 62V174" stroke="'+BR+'" stroke-width="4" stroke-linecap="round"/><path d="M118 64q0-16-14-12" fill="none" stroke="'+BR+'" stroke-width="4" stroke-linecap="round"/><path d="M96 114L116 102" stroke="'+SK+'" stroke-width="5" stroke-linecap="round"/><g fill="'+CR+'" stroke="'+p.a1+'" stroke-opacity=".5" stroke-width="1.2"><circle cx="18" cy="154" r="10"/><circle cx="31" cy="148" r="12"/><circle cx="44" cy="154" r="10"/><circle cx="30" cy="160" r="10"/></g><circle cx="53" cy="153" r="5.5" fill="#3a2a1e"/><g fill="#3a2a1e"><rect x="22" y="164" width="3" height="10"/><rect x="38" y="164" width="3" height="10"/></g>'},
function(p){return '<path d="M66 98C28 68 8 104 26 142C40 120 54 114 66 114Z" fill="#fff" stroke="'+p.acc+'" stroke-width="1.5" opacity=".97"/><path d="M84 98C122 68 142 104 124 142C110 120 96 114 84 114Z" fill="#fff" stroke="'+p.acc+'" stroke-width="1.5" opacity=".97"/><path d="M50 174L64 94Q75 86 86 94L100 174Z" fill="'+CR+'" stroke="'+p.acc+'" stroke-width="1.5"/><circle cx="75" cy="74" r="12" fill="'+SK+'"/><path d="M63 72q12-16 24 0q-12-4-24 0z" fill="'+BR+'"/><ellipse cx="75" cy="56" rx="15" ry="4.5" fill="none" stroke="'+GD+'" stroke-width="3"/><polygon fill="'+GD+'" points="75,106 77.5,113 85,113.5 79,118 81,125 75,121 69,125 71,118 65,113.5 72.5,113"/>'},
function(p){return '<circle cx="75" cy="52" r="38" fill="'+p.acc+'" opacity=".28"/><rect x="58" y="76" width="34" height="86" rx="4" fill="'+CR+'" stroke="'+p.acc+'" stroke-width="1.5"/><path d="M60 82q6 10 10 0t12 0t8 0" fill="none" stroke="#efe0b8" stroke-width="5" stroke-linecap="round"/><path d="M75 26q16 20 0 44q-16-22 0-44z" fill="'+GD+'"/><path d="M75 44q7 10 0 22q-7-12 0-22z" fill="#fff4c4"/><rect x="74" y="68" width="2" height="9" fill="#3a2a1e"/><ellipse cx="75" cy="164" rx="42" ry="9" fill="'+BR+'"/><g transform="translate(75 158)"><ellipse cx="-22" cy="0" rx="16" ry="6" transform="rotate(-20 -22 0)" fill="'+p.a1+'"/><ellipse cx="22" cy="0" rx="16" ry="6" transform="rotate(20 22 0)" fill="'+p.a1+'"/><circle cx="-4" cy="-2" r="4.5" fill="'+R+'"/><circle cx="5" cy="-4" r="4.5" fill="'+R+'"/><circle cx="0" cy="3" r="4.5" fill="'+R+'"/></g>'},
function(p){return '<rect x="28" y="96" width="94" height="66" fill="'+p.a1+'"/><polygon points="22,98 75,68 128,98" fill="'+p.a2+'"/><rect x="60" y="44" width="30" height="54" fill="'+p.a1+'"/><polygon points="57,46 75,14 93,46" fill="'+p.a2+'"/><path d="M75 0V16M69 6H81" stroke="'+GD+'" stroke-width="3" stroke-linecap="round"/><circle cx="75" cy="64" r="6" fill="'+GD+'"/><path d="M66 162V138a9 9 0 0 1 18 0V162Z" fill="'+GD+'"/><path d="M38 134V122a7 7 0 0 1 14 0V134ZM98 134V122a7 7 0 0 1 14 0V134Z" fill="'+GD+'"/>'},
function(p){return '<g fill="'+p.sn+'" stroke="'+p.a1+'" stroke-width="1.8"><circle cx="75" cy="140" r="30"/><circle cx="75" cy="98" r="22"/><circle cx="75" cy="60" r="16"/></g><path d="M52 96L26 80M98 96L124 82" stroke="'+BR+'" stroke-width="3.5" stroke-linecap="round"/><rect x="60" y="34" width="30" height="16" fill="'+p.a1+'"/><rect x="54" y="48" width="42" height="5" rx="2" fill="'+p.a1+'"/><rect x="60" y="42" width="30" height="4" fill="'+GD+'"/><g fill="#2b2b2b"><circle cx="69" cy="58" r="2"/><circle cx="81" cy="58" r="2"/><circle cx="75" cy="92" r="2.4"/><circle cx="75" cy="102" r="2.4"/><circle cx="75" cy="112" r="2.4"/></g><polygon points="75,63 91,67 75,70" fill="#f08a24"/><rect x="58" y="74" width="34" height="8" rx="4" fill="'+R+'"/><polygon points="82,80 92,80 94,100 85,100" fill="'+R+'"/>'},
function(p){return '<circle cx="118" cy="26" r="11" fill="'+CR+'" opacity=".92"/><rect x="6" y="110" width="46" height="50" fill="'+p.a1+'"/><polygon points="2,112 29,86 56,112" fill="'+p.sn+'" stroke="'+p.a1+'" stroke-width="1.5"/><rect x="18" y="124" width="12" height="14" fill="'+GD+'"/><rect x="50" y="90" width="54" height="70" fill="'+p.a2+'"/><polygon points="44,92 77,62 110,92" fill="'+p.sn+'" stroke="'+p.a2+'" stroke-width="1.5"/><rect x="88" y="62" width="9" height="18" fill="'+p.a1+'"/><rect x="60" y="104" width="12" height="14" fill="'+GD+'"/><rect x="82" y="104" width="12" height="14" fill="'+GD+'"/><path d="M69 160V138h16V160Z" fill="'+GD+'"/><rect x="106" y="114" width="38" height="46" fill="'+p.a1+'"/><polygon points="102,116 125,94 148,116" fill="'+p.sn+'" stroke="'+p.a1+'" stroke-width="1.5"/><rect x="118" y="128" width="12" height="14" fill="'+GD+'"/>'},
function(p){return '<circle cx="75" cy="78" r="56" fill="'+p.acc+'" opacity=".2"/><path d="M75 0V26" stroke="'+BR+'" stroke-width="3"/><circle cx="75" cy="4" r="4" fill="none" stroke="'+BR+'" stroke-width="2.5"/><polygon points="56,42 94,42 86,26 64,26" fill="'+BR+'"/><rect x="58" y="42" width="34" height="76" fill="'+GD+'" opacity=".9"/><g stroke="'+BR+'" stroke-width="3"><path d="M58 42V118M92 42V118M75 42V118"/></g><ellipse cx="75" cy="86" rx="8" ry="14" fill="#fff4c4"/><rect x="54" y="116" width="42" height="9" rx="2" fill="'+BR+'"/><path d="M60 26q15-12 30 0" fill="none" stroke="'+p.sn+'" stroke-width="5" stroke-linecap="round"/><g fill="'+p.a1+'"><polygon points="20,172 32,132 44,172"/><polygon points="106,172 118,138 130,172"/></g>'}
];
function coverSVG(id,th){var s=dvStyle(id),p=s.p,u='dvBg'+id;
 return '<svg viewBox="0 0 320 195" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="'+u+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+p.bg+'"/><stop offset="1" stop-color="'+p.bg2+'"/></linearGradient>'+
 (th?'':'<pattern id="dvHt" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.3" fill="#000" fill-opacity=".2"/></pattern><linearGradient id="dvHg" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="dvHm"><rect width="320" height="195" fill="url(#dvHg)"/></mask><filter id="dvGr"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0"/></filter>')+
 '</defs><rect width="320" height="195" fill="url(#'+u+')"/>'+(th?'':'<rect width="320" height="195" fill="url(#dvHt)" mask="url(#dvHm)"/>')+
 '<g fill="'+p.sn+'" opacity=".75"><circle cx="186" cy="28" r="2"/><circle cx="300" cy="18" r="2"/><circle cx="312" cy="70" r="1.6"/><circle cx="176" cy="92" r="1.6"/><circle cx="104" cy="14" r="1.6"/><circle cx="150" cy="120" r="1.6"/></g>'+
 '<path d="M0 195V150Q50 128 120 146T250 138T320 148V195Z" fill="'+p.sn+'"/><g transform="translate(168 8)">'+ART[s.d](p)+'</g>'+
 '<text x="16" y="48" font-family="system-ui,Segoe UI,Roboto,sans-serif" font-weight="900" font-size="30" fill="'+p.acc+'" textLength="84" lengthAdjust="spacingAndGlyphs">Merry</text>'+
 '<text x="16" y="90" font-family="Snell Roundhand,Segoe Script,Brush Script MT,Apple Chancery,cursive" font-size="38" fill="'+p.ink+'" textLength="146" lengthAdjust="spacingAndGlyphs">Christmas</text>'+
 (th?'':'<rect width="320" height="195" filter="url(#dvGr)" opacity=".3" style="mix-blend-mode:multiply"/>')+'</svg>'}
var VERSES=[
 ['For unto you is born this day in the city of David a Saviour, which is Christ the Lord.','Luke 2:11'],
 ['Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people.','Luke 2:10'],
 ['Glory to God in the highest, and on earth peace, good will toward men.','Luke 2:14'],
 ['For unto us a child is born, unto us a son is given.','Isaiah 9:6'],
 ['Behold, a virgin shall conceive, and bear a son, and shall call his name Immanuel.','Isaiah 7:14'],
 ['And they shall call his name Emmanuel, which being interpreted is, God with us.','Matthew 1:23'],
 ['When they saw the star, they rejoiced with exceeding great joy.','Matthew 2:10'],
 ['And the Word was made flesh, and dwelt among us.','John 1:14'],
 ['The people that walked in darkness have seen a great light.','Isaiah 9:2'],
 ['For with God nothing shall be impossible.','Luke 1:37'],
 ['Thanks be unto God for his unspeakable gift.','2 Corinthians 9:15']];

var INFO={
  about:['About',['This is a personal Christmas card, sent to you by someone who thought of you. Tap the envelope to open it.','Built under '+DV_CFG.org+'.']],
  privacy:['Privacy',['Your card is stored only in the link you were sent. This app has no ads and does not track you.','If you send a thank-you reply, only the person who sent you the card can read it.']]
};
var $=function(i){return document.getElementById(i)};
var dvS={id:'',to:'',from:'',msg:DV_CFG.defMsg,s:0,v:0},dvView='home',dvDeferred=null,dvTimers=[],dvToastT=0,hasLink=false;
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function clean(s,n){return String(s||'').replace(/\s+/g,' ').trim().slice(0,n)}
function dvToast(m){var t=$('dvToast');t.textContent=m;t.classList.add('dvOn');clearTimeout(dvToastT);dvToastT=setTimeout(function(){t.classList.remove('dvOn')},3000)}

/* ===== Settings ===== */
function syncThemeColor(){$('dvMetaTheme').setAttribute('content',document.documentElement.style.getPropertyValue('--dvAcc')||DV_CFG.accent)}
function applyAccent(c){document.documentElement.style.setProperty('--dvAcc',c);store('dvAcc',c);syncThemeColor();var b=$('dvAccents').children;for(var i=0;i<b.length;i++)b[i].setAttribute('aria-pressed',String(b[i].dataset.c===c))}
function applyScale(v){document.documentElement.style.setProperty('--dvScale',v/100);$('dvScaleVal').textContent=v+'%';$('dvScaleIn').value=v;store('dvScale',String(v));setTimeout(dvFit,50)}
function applyDark(on){document.body.classList.toggle('dvDark',on);$('dvDark').setAttribute('aria-checked',String(on));store('dvDark',on?'1':'0')}
function buildAccents(){var w=$('dvAccents');DV_CFG.accents.forEach(function(a){var b=document.createElement('button');b.type='button';b.dataset.c=a[1];b.style.background=a[1];b.setAttribute('aria-label',a[0]);b.setAttribute('aria-pressed','false');b.innerHTML='<svg class="dvI"><use href="#i-check"/></svg>';b.onclick=function(){applyAccent(a[1])};w.appendChild(b)})}

/* ===== Drawers and sheets ===== */
function openDrawer(side){closeAll();var d=$(side==='L'?'dvLeft':'dvRight');d.removeAttribute('inert');d.classList.add('dvOpen');$('dvScrim').classList.add('dvOn')}
function closeDrawers(){['dvLeft','dvRight'].forEach(function(i){var d=$(i);d.classList.remove('dvOpen');d.setAttribute('inert','')});$('dvScrim').classList.remove('dvOn')}
function openOv(id){closeDrawers();$(id).classList.add('dvOn')}
function openFull(id){closeDrawers();$(id).classList.add('dvOn')}
function closeOvs(){var o=document.querySelectorAll('.dvOv,.dvFull');for(var i=0;i<o.length;i++)o[i].classList.remove('dvOn')}
function closeAll(){closeDrawers();closeOvs()}

/* ===== Router ===== */
var SUB={home:['Home','A personal Christmas card'],card:['Your card','Tap the envelope to open it'],more:['More','Pages and settings']};
function dvGo(v,infoKey){
  closeAll();
  var views=document.querySelectorAll('.dvView');for(var i=0;i<views.length;i++)views[i].classList.remove('dvOn');
  $('dvV-'+v).classList.add('dvOn');dvView=v;
  var nb=document.querySelectorAll('.dvNav button');for(i=0;i<nb.length;i++)nb[i].classList.toggle('dvOn',nb[i].dataset.go===v||(v==='info'&&nb[i].dataset.go==='more'));
  if(v==='info'){var f=INFO[infoKey];$('dvInfoT').textContent=f[0];var b=$('dvInfoB');b.textContent='';f[1].forEach(function(t){var p=document.createElement('p');p.textContent=t;b.appendChild(p)});$('dvSubT').textContent=f[0];$('dvSubD').textContent=DV_CFG.app}
  else{$('dvSubT').textContent=SUB[v][0];$('dvSubD').textContent=SUB[v][1]}
  $('dvMain').scrollTop=0;
  $('dvBtnMenu').querySelector('use').setAttribute('href',v==='info'?'#i-back':'#i-menu');$('dvBtnMenu').setAttribute('aria-label',v==='info'?'Back':'Open pages menu');
  if(v==='card'){dvRenderCard(dvS);dvReset();setTimeout(function(){dvFit();dvSnow.start()},30);dvSyncReply()}else dvSnow.stop();
}

/* ===== Card ===== */
function dvRenderCard(o){
  var to=clean(o.to,40),from=clean(o.from,40),msg=clean(o.msg,120)||DV_CFG.defMsg,p=dvStyle(o.s).p,ve=o.v>0?VERSES[o.v-1]:null;
  $('dvFront').innerHTML=coverSVG(o.s,false);
  $('dvCardTitle').textContent=to?'A card for '+to:'Your Christmas card';
  $('dvStage').style.setProperty('--cPa',p.pa);
  $('dvAddr').textContent=to?'For '+to:'A Christmas card';
  $('dvDear').textContent=to?'Dear '+to+',':'Dear friend,';
  $('dvVerse').textContent=ve?ve[0]:'';$('dvRef').textContent=ve?ve[1]:'';
  $('dvVerse').style.display=ve?'':'none';$('dvRef').style.display=ve?'':'none';$('dvGarland').style.display=ve?'none':'';
  $('dvMsg').textContent=msg;
  $('dvFromOut').textContent=from?'With love, '+from:'With love';
  $('dvEnvWrap').setAttribute('aria-label',to?'Open the Christmas card for '+to:'Open the Christmas card');
}
function dvFit(){var st=$('dvStage'),rig=$('dvRig');if(!st.clientHeight)return;var eh=rig.offsetHeight/2,a=st.clientHeight-64;
  st.style.setProperty('--dvSc',Math.max(.4,Math.min(1,a/eh)).toFixed(3));st.style.setProperty('--dvSo',Math.max(.4,Math.min(1,a/(eh*2))).toFixed(3))}
function dvClear(){dvTimers.forEach(clearTimeout);dvTimers=[]}
function dvReset(){dvClear();var st=$('dvStage');st.classList.add('dvNoTr');st.classList.remove('s1','s1b','s2','s3','s4');void st.offsetWidth;st.classList.remove('dvNoTr')}
function dvPlay(){var st=$('dvStage');if(st.classList.contains('s1'))return;
  [[0,'s1'],[450,'s1b'],[700,'s2'],[1550,'s3'],[2400,'s4']].forEach(function(s){dvTimers.push(setTimeout(function(){st.classList.add(s[1])},s[0]))})}
function dvReadHash(){
  var h=location.hash.replace(/^#/,'');if(!h)return false;
  var p=new URLSearchParams(h),id=p.get('c')||'';if(!/^[a-z0-9]{10}$/.test(id))return false;
  var s=parseInt(p.get('s'),10),v=parseInt(p.get('v'),10);
  dvS={id:id,to:clean(p.get('to'),40),from:clean(p.get('from'),40),msg:clean(p.get('msg'),120),s:(s>=0&&s<36)?s:0,v:(v>=0&&v<=VERSES.length)?v:0};return true}

/* ===== Reply (one reply per card you were sent) ===== */
function setReplyBtn(state){var b=$('dvReply'),t=$('dvReplyT');b.hidden=false;
  if(state==='done'){t.textContent='Reply sent';b.disabled=true}
  else if(state==='wait'){t.textContent='Reply waiting to send';b.disabled=true}
  else{t.textContent='Send thanks';b.disabled=false}}
async function dvSyncReply(){
  var b=$('dvReply');b.hidden=true;if(!DV_CFG.api||!dvS.id)return;
  var id=dvS.id,done=await dvIdb('get','r_'+id),q=await dvIdb('get','q_'+id);
  if(dvS.id!==id)return;
  if(done){setReplyBtn('done');return}
  if(q){setReplyBtn('wait');return}
  setReplyBtn('open');
  var r=await dvPost({a:'chk',id:id});if(dvS.id!==id)return;
  if(r&&r.ok&&r.can===false){if(r.done){setReplyBtn('done');dvIdb('set','r_'+id,1)}else b.hidden=true}
}
async function dvFlush(){
  var keys=await dvIdb('keys');if(!keys)return;
  for(var i=0;i<keys.length;i++){var k=String(keys[i]);if(k.indexOf('q_')!==0)continue;
    var id=k.slice(2),text=await dvIdb('get',k),r=await dvPost({a:'reply',id:id,x:text});
    if(r&&r.ok){await dvIdb('del',k);await dvIdb('set','r_'+id,1);if(dvS.id===id)setReplyBtn('done')}
    else if(r&&r.code!=='NET'){await dvIdb('del',k);if(r.code==='DONE')await dvIdb('set','r_'+id,1);if(dvS.id===id)dvSyncReply()}}
}
async function dvSubmitReply(){
  var t=clean($('dvReplyIn').value,300);if(t.length<2){dvToast('Please write a short reply.');return}
  var id=dvS.id;closeOvs();dvToast('Sending your reply...');
  var r=await dvPost({a:'reply',id:id,x:t});
  if(r&&r.ok){await dvIdb('set','r_'+id,1);dvToast('Thank you. Your reply has been sent.');if(dvS.id===id)setReplyBtn('done')}
  else if(!r||r.code==='NET'){await dvIdb('set','q_'+id,t);dvToast('No connection. Your reply will be sent when you are back online.');if(dvS.id===id)setReplyBtn('wait')}
  else{if(r.code==='DONE'){await dvIdb('set','r_'+id,1);if(dvS.id===id)setReplyBtn('done')}dvToast(r.msg||'Your reply could not be sent.')}
}

/* ===== Install ===== */
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dvDeferred=e});
window.addEventListener('appinstalled',function(){dvDeferred=null;dvToast('App installed')});
function dvInstall(){
  if(dvDeferred){dvDeferred.prompt();dvDeferred=null;return}
  if(window.matchMedia('(display-mode: standalone)').matches){dvToast('The app is already installed');return}
  dvToast('In Chrome, open the menu and tap Add to Home screen')}

/* ===== Snow ===== */
var dvSnow={cv:null,cx:null,fl:[],run:false,raf:0,w:0,h:0,
  init:function(){this.cv=$('dvSnow');this.cx=this.cv.getContext('2d')},
  size:function(){var st=$('dvStage'),d=Math.min(window.devicePixelRatio||1,2);this.w=st.clientWidth;this.h=st.clientHeight;this.cv.width=this.w*d;this.cv.height=this.h*d;this.cx.setTransform(d,0,0,d,0,0);
    var n=Math.round(this.w*this.h/6500);this.fl=[];for(var i=0;i<n;i++)this.fl.push({x:Math.random()*this.w,y:Math.random()*this.h,r:1+Math.random()*2.4,v:.35+Math.random()*.9,p:Math.random()*6.28,a:.25+Math.random()*.5})},
  draw:function(move){var c=this.cx;c.clearRect(0,0,this.w,this.h);c.fillStyle='rgba(255,255,255,.88)';
    for(var i=0;i<this.fl.length;i++){var f=this.fl[i];if(move){f.y+=f.v;f.p+=.012;f.x+=Math.sin(f.p)*f.a;if(f.y>this.h+4){f.y=-4;f.x=Math.random()*this.w}if(f.x>this.w+4)f.x=-4;if(f.x<-4)f.x=this.w+4}
      c.beginPath();c.arc(f.x,f.y,f.r,0,6.283);c.fill()}},
  start:function(){var s=this;if(s.run)return;s.size();s.draw(false);if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;s.run=true;
    (function loop(){if(!s.run)return;s.draw(true);s.raf=requestAnimationFrame(loop)})()},
  stop:function(){this.run=false;cancelAnimationFrame(this.raf)}};

/* ===== Hero, gear ring and other apps ===== */
var PH='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect width="180" height="180" fill="#e4e8ee"/><circle cx="90" cy="70" r="32" fill="#9aa5b4"/><path d="M26 180a64 64 0 0 1 128 0z" fill="#9aa5b4"/></svg>');
function fillHero(){var o=DV_CFG.owner;$('dvPhoto').src=o.photo||PH;$('dvOwnName').textContent=o.name;$('dvOwnRole').textContent=o.role;$('dvOwnMsg').textContent=o.msg;$('dvOwnSign').textContent='With love, '+o.name}
function buildGear(){var pts=[],i,R1=98,R2=107;
  for(i=0;i<24;i++){var b=i*15;[[R1,b],[R2,b+3],[R2,b+8],[R1,b+11]].forEach(function(q){var r=q[1]*Math.PI/180;pts.push((q[0]*Math.cos(r)).toFixed(1)+' '+(q[0]*Math.sin(r)).toFixed(1))})}
  $('dvGear').innerHTML='<path fill-rule="evenodd" d="M'+pts.join('L')+'Z M91 0A91 91 0 1 0 -91 0A91 91 0 1 0 91 0Z"/>'}
function appUrl(u){u=String(u||'').trim();return u?(/^https?:\/\//i.test(u)?u:'https://'+u):''}
function renderApps(){['dvAppsS','dvAppsO'].forEach(function(id){var w=$(id);w.textContent='';DV_CFG.apps.forEach(function(a){var url=appUrl(a.u),el;
  if(url){el=document.createElement('a');el.href=url;el.target='_blank';el.rel='noopener'}
  else{el=document.createElement('button');el.type='button';el.onclick=function(){dvToast('This app link is coming soon.')}}
  el.className='dvAppBtn';el.textContent=a.n;w.appendChild(el)})})}

/* ===== Android back button or swipe closes the top-most open page ===== */
var dvSentinel=false,dvIgnorePop=false;
function dvTop(){var ids=['dvReplyOv','dvBank','dvSupport','dvOther'];for(var i=0;i<ids.length;i++)if($(ids[i]).classList.contains('dvOn'))return ids[i];
  if($('dvLeft').classList.contains('dvOpen')||$('dvRight').classList.contains('dvOpen'))return 'drawer';
  if($('dvV-card').classList.contains('dvOn'))return 'card';return ''}
function dvSyncBack(){var open=!!dvTop();
  if(open&&!dvSentinel){history.pushState({dv:1},'',location.href);dvSentinel=true}
  else if(!open&&dvSentinel){dvSentinel=false;dvIgnorePop=true;history.back()}}
window.addEventListener('popstate',function(){
  if(dvIgnorePop){dvIgnorePop=false;return}
  dvSentinel=false;var t=dvTop();
  if(t==='drawer')closeDrawers();else if(t==='card')dvGo('home');else if(t)$(t).classList.remove('dvOn');
  setTimeout(dvSyncBack,0)});

/* ===== Wire up ===== */
function act(a){
  if(a==='support')openOv('dvSupport');
  else if(a==='apps')openFull('dvOther');
  else if(a==='install')dvInstall();
  else if(a==='settings')openDrawer('R')}
function openWa(){var n=String(DV_CFG.whatsapp).replace(/\D/g,'');if(n.length<8){dvToast('The WhatsApp number has not been set yet.');return}
  window.open('https://wa.me/'+n+'?text='+encodeURIComponent('Hello, I would like guidance on joining the Support Community.'),'_blank','noopener')}
function openBank(){var b=DV_CFG.bank;$('dvQr').innerHTML=dvQRSvg('Account Number: '+b.number+'\nAccount Name: '+b.name+'\nBank: '+b.bank);closeDrawers();$('dvBank').classList.add('dvOn')}
function init(){
  dvSnow.init();buildAccents();fillHero();buildGear();renderApps();
  applyAccent(store('dvAcc')||DV_CFG.accent);
  var sc=parseInt(store('dvScale'),10);applyScale(sc>=100&&sc<=135?sc:100);
  applyDark(store('dvDark')==='1');
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
  document.addEventListener('click',function(e){
    var el=e.target.closest('[data-go],[data-act],[data-info],[data-close],[data-ovclose],[data-bank],[data-home],[data-wa]');if(!el)return;
    if(el.dataset.go)dvGo(el.dataset.go);
    else if(el.dataset.act)act(el.dataset.act);
    else if(el.dataset.info)dvGo('info',el.dataset.info);
    else if(el.hasAttribute('data-close'))closeDrawers();
    else if(el.hasAttribute('data-ovclose')){var ov=el.closest('.dvOv');if(ov)ov.classList.remove('dvOn')}
    else if(el.hasAttribute('data-bank'))openBank();
    else if(el.hasAttribute('data-home'))dvGo('home');
    else if(el.hasAttribute('data-wa'))openWa()});
  $('dvBtnMenu').onclick=function(){if(dvView==='info')dvGo('more');else openDrawer('L')};
  $('dvBtnDots').onclick=function(){openDrawer('R')};
  $('dvSupBtn').onclick=function(){openOv('dvSupport')};
  $('dvScrim').onclick=closeDrawers;
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
  $('dvScaleIn').oninput=function(){applyScale(parseInt(this.value,10))};
  $('dvDark').onclick=function(){applyDark(this.getAttribute('aria-checked')!=='true')};
  var ev=$('dvEnvWrap');ev.addEventListener('click',dvPlay);
  ev.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();dvPlay()}});
  $('dvReplay').onclick=function(){dvReset()};
  $('dvReply').onclick=function(){$('dvReplyIn').value='';$('dvReplyCnt').textContent='0 / 300';openOv('dvReplyOv');setTimeout(function(){$('dvReplyIn').focus()},60)};
  $('dvReplyIn').addEventListener('input',function(){$('dvReplyCnt').textContent=this.value.length+' / 300'});
  $('dvReplySend').onclick=dvSubmitReply;
  window.addEventListener('resize',function(){dvFit();if(dvView==='card'){dvSnow.stop();dvSnow.start()}});
  window.addEventListener('online',dvFlush);
  document.addEventListener('visibilitychange',function(){if(document.hidden)dvSnow.stop();else if(dvView==='card')dvSnow.start()});
  window.addEventListener('hashchange',function(){if(dvReadHash()){hasLink=true;$('dvNavCard').hidden=false;dvGo('card')}});
  if(dvReadHash()){hasLink=true;$('dvNavCard').hidden=false;dvGo('card')}else dvGo('home');
  var mo=new MutationObserver(function(){setTimeout(dvSyncBack,0)});
  ['dvReplyOv','dvBank','dvSupport','dvOther','dvLeft','dvRight','dvV-card'].forEach(function(id){mo.observe($(id),{attributes:true,attributeFilter:['class']})});
  dvSyncBack();
  dvFlush();
}
init();
