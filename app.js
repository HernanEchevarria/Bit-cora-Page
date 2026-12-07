{
const K='bitacora-mvp-v2',TOTAL=195;
const geo=window.BitacoraGeo;
/* País en español -> [nombre en el mapa, continente] */
const C={'Perú':['Peru','Sudamérica'],'Colombia':['Colombia','Sudamérica'],'Ecuador':['Ecuador','Sudamérica'],'Bolivia':['Bolivia','Sudamérica'],'Chile':['Chile','Sudamérica'],'Argentina':['Argentina','Sudamérica'],'Brasil':['Brazil','Sudamérica'],'Uruguay':['Uruguay','Sudamérica'],'Paraguay':['Paraguay','Sudamérica'],'Venezuela':['Venezuela','Sudamérica'],
'México':['Mexico','Norteamérica'],'Estados Unidos':['United States','Norteamérica'],'Canadá':['Canada','Norteamérica'],'Guatemala':['Guatemala','Norteamérica'],'Costa Rica':['Costa Rica','Norteamérica'],'Panamá':['Panama','Norteamérica'],'Cuba':['Cuba','Norteamérica'],'República Dominicana':['Dominican Rep.','Norteamérica'],'Honduras':['Honduras','Norteamérica'],'Nicaragua':['Nicaragua','Norteamérica'],'El Salvador':['El Salvador','Norteamérica'],
'España':['Spain','Europa'],'Francia':['France','Europa'],'Italia':['Italy','Europa'],'Portugal':['Portugal','Europa'],'Reino Unido':['United Kingdom','Europa'],'Países Bajos':['Netherlands','Europa'],'Alemania':['Germany','Europa'],'Suiza':['Switzerland','Europa'],'Grecia':['Greece','Europa'],'Irlanda':['Ireland','Europa'],'Bélgica':['Belgium','Europa'],'Austria':['Austria','Europa'],'Croacia':['Croatia','Europa'],'Noruega':['Norway','Europa'],'Suecia':['Sweden','Europa'],'Polonia':['Poland','Europa'],'República Checa':['Czech Rep.','Europa'],'Hungría':['Hungary','Europa'],'Turquía':['Turkey','Europa'],
'Japón':['Japan','Asia'],'China':['China','Asia'],'Corea del Sur':['Korea','Asia'],'Tailandia':['Thailand','Asia'],'Vietnam':['Vietnam','Asia'],'Indonesia':['Indonesia','Asia'],'India':['India','Asia'],'Filipinas':['Philippines','Asia'],'Malasia':['Malaysia','Asia'],'Emiratos Árabes':['United Arab Emirates','Asia'],'Israel':['Israel','Asia'],'Jordania':['Jordan','Asia'],'Nepal':['Nepal','Asia'],
'Marruecos':['Morocco','África'],'Egipto':['Egypt','África'],'Sudáfrica':['South Africa','África'],'Kenia':['Kenya','África'],'Tanzania':['Tanzania','África'],'Túnez':['Tunisia','África'],
'Australia':['Australia','Oceanía'],'Nueva Zelanda':['New Zealand','Oceanía']};
const CONTS=['Sudamérica','Norteamérica','Europa','Asia','África','Oceanía'];
const GAZ=[['Lima','Perú',-12.046,-77.043],['Cusco','Perú',-13.532,-71.967],['Machu Picchu','Perú',-13.163,-72.545],['Arequipa','Perú',-16.409,-71.537],['Paracas','Perú',-13.834,-76.25],['Huacachina','Perú',-14.087,-75.763],['Lago Titicaca','Perú',-15.84,-70.022],['Iquitos','Perú',-3.749,-73.253],['Máncora','Perú',-4.104,-81.045],['Huaraz','Perú',-9.527,-77.528],['Bogotá','Colombia',4.711,-74.072],['Medellín','Colombia',6.244,-75.581],['Cartagena','Colombia',10.391,-75.479],['Quito','Ecuador',-.18,-78.467],['Galápagos','Ecuador',-.743,-90.313],['La Paz','Bolivia',-16.5,-68.15],['Salar de Uyuni','Bolivia',-20.134,-67.489],['Santiago','Chile',-33.449,-70.669],['San Pedro de Atacama','Chile',-22.909,-68.2],['Buenos Aires','Argentina',-34.604,-58.382],['Mendoza','Argentina',-32.889,-68.845],['Bariloche','Argentina',-41.133,-71.31],['Río de Janeiro','Brasil',-22.907,-43.173],['Ciudad de México','México',19.433,-99.133],['Cancún','México',21.161,-86.851],['Oaxaca','México',17.073,-96.726],['Nueva York','Estados Unidos',40.713,-74.006],['Madrid','España',40.417,-3.704],['Barcelona','España',41.385,2.173],['París','Francia',48.857,2.352],['Roma','Italia',41.902,12.496],['Lisboa','Portugal',38.722,-9.139],['Londres','Reino Unido',51.507,-.128],['Ámsterdam','Países Bajos',52.368,4.904],['Tokio','Japón',35.676,139.65],['Kioto','Japón',35.012,135.768],['Bangkok','Tailandia',13.756,100.502],['Bali','Indonesia',-8.34,115.092],['Marrakech','Marruecos',31.629,-7.981],['Ciudad del Cabo','Sudáfrica',-33.925,18.424],['Sídney','Australia',-33.869,151.209]];
const UCOL=['#0f0f0f','#ff5a4e','#2a9d6f','#0a6cff','#c2410c','#7c3aed','#0891b2','#be185d'];
const uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const ico=(n,extra='')=>`<svg class="i" ${extra}><use href="#i-${n}"/></svg>`;

/* Fotos de ejemplo dibujadas (paisajes generados) */
const SC=new Map();
function scene(k,n){
  const key=k+n;if(SC.has(key))return SC.get(key);
  const H=[205,18,330,190,35,255,10,170,45,220,300,25,195,15][n%14],hs=(h,s,l)=>`hsl(${h},${s}%,${l}%)`;
  const sx=70+(n*53)%260,sy=80+(n*29)%70,dk=l=>hs((H+200)%360,28,l);let g='';
  if(k==='mont')g=`<path d="M0 290 L90 165 L150 235 L235 110 L320 245 L400 185 V400 H0Z" fill="${dk(40)}"/><path d="M235 110 L262 150 L246 146 L232 160 L214 142Z" fill="#fff" opacity=".9"/><path d="M0 345 L120 262 L220 322 L310 272 L400 318 V400 H0Z" fill="${dk(24)}"/>`;
  else if(k==='mar')g=`<rect y="245" width="400" height="160" fill="${hs((H+180)%360,55,42)}"/><path d="M0 275 Q50 265 100 275 T200 275 T300 275 T400 275" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none"/><path d="M0 305 Q60 295 120 305 T240 305 T360 305" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none"/><path d="M0 345 Q200 305 400 352 V400 H0Z" fill="${hs(40,62,78)}"/>`;
  else if(k==='city'){for(let i=0;i<10;i++){const h=90+((n*7+i*37)%130),x=i*41;g+=`<rect x="${x}" y="${400-h-40}" width="38" height="${h+40}" fill="${dk(18+(i%3)*7)}"/>`;for(let w=0;w<Math.floor(h/26);w++)g+=`<rect x="${x+8}" y="${400-h-28+w*26}" width="8" height="10" fill="#ffe7a8" opacity="${(i+w)%3?'.15':'.8'}"/><rect x="${x+22}" y="${400-h-28+w*26}" width="8" height="10" fill="#ffe7a8" opacity="${(i*w)%4?'.15':'.7'}"/>`}}
  else if(k==='selva')g=`<path d="M0 270 Q100 210 200 260 T400 240 V400 H0Z" fill="${hs(140,35,38)}"/><path d="M0 320 Q120 270 240 318 T400 300 V400 H0Z" fill="${hs(150,42,24)}"/>`+[40,110,190,280,350].map((x,i)=>`<circle cx="${x}" cy="${305-(i%2)*20}" r="${26+(i%3)*6}" fill="${hs(130+i*5,40,20+i*2)}"/>`).join('');
  else g=`<path d="M0 280 Q120 230 230 280 T400 265 V400 H0Z" fill="${hs(32,70,66)}"/><path d="M0 335 Q150 285 280 330 T400 320 V400 H0Z" fill="${hs(26,60,52)}"/>`;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hs(H,68,60)}"/><stop offset="1" stop-color="${hs((H+35)%360,85,84)}"/></linearGradient></defs><rect width="400" height="400" fill="url(#s)"/><circle cx="${sx}" cy="${sy}" r="32" fill="#fff6d8" opacity=".92"/>${g}</svg>`;
  const u='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);SC.set(key,u);return u;
}
const src=s=>s.startsWith('scene:')?scene(...s.slice(6).split(':').map((v,i)=>i?+v:v)):s;

function seed(){
  const g=n=>GAZ.find(x=>x[0]===n);
  const pl=(trip,n,date,cat)=>{const x=g(n);return{id:uid(),trip,name:x[0],country:x[1],lat:x[2],lng:x[3],date,cat}};
  const places=[pl('t1','Lima','2026-03-02','Ciudad'),pl('t1','Paracas','2026-03-04','Playa'),pl('t1','Arequipa','2026-03-07','Ciudad'),pl('t1','Cusco','2026-03-10','Ciudad'),pl('t1','Machu Picchu','2026-03-12','Atracción'),pl('t2','Bogotá','2026-07-15','Ciudad'),pl('t2','Medellín','2026-07-18','Ciudad'),pl('t2','Cartagena','2026-07-22','Playa'),pl('t3','Buenos Aires','2025-11-08','Ciudad'),pl('t3','Mendoza','2025-11-12','Naturaleza')];
  const P=n=>places.find(p=>p.name===n).id;
  const po=(trip,place,author,title,text,rating,date,photos,likes=[],comments=[])=>({id:uid(),trip,place:place&&P(place),author,title,text,rating,date,photos,likes,comments});
  return{
    users:[{id:'u1',name:'Ana Torres',handle:'ana.viaja',bio:'Fotógrafa de fin de semana · Lima'},{id:'u2',name:'Luis Rojas',handle:'luisrojas',bio:'Siempre buscando el mejor ceviche'},{id:'u3',name:'Camila Díaz',handle:'cami.mochila',bio:'Mochilera'},{id:'u4',name:'Diego Paz',handle:'diegopaz',bio:'Planifica todo en hojas de cálculo'}],
    links:[{a:'u1',b:'u2',type:'Pareja'},{a:'u1',b:'u3',type:'Amigos'},{a:'u1',b:'u4',type:'Amigos'},{a:'u3',b:'u4',type:'Amigos'}],
    trips:[{id:'t1',title:'Ruta del Sur',start:'2026-03-01',end:'2026-03-14',desc:'Dos semanas por la costa y la sierra sur del Perú.',members:['u1','u2'],privacy:'amigos',cover:'scene:mont:5'},
      {id:'t2',title:'Colombia con amigos',start:'2026-07-14',end:'2026-07-25',desc:'Café, salsa y Caribe.',members:['u1','u3','u4'],privacy:'publico',cover:'scene:mar:9'},
      {id:'t3',title:'Vinos y tango',start:'2025-11-07',end:'2025-11-15',desc:'Una semana entre Buenos Aires y Mendoza.',members:['u2'],privacy:'publico',cover:'scene:city:4'}],
    places,
    posts:[
      po('t1','Lima','u2','Atardecer en Miraflores','Primer día del viaje: caminata por el malecón y parapente al final de la tarde.',4,'2026-03-02',['scene:mar:12'],['u1']),
      po('t1','Paracas','u1','Lobos marinos al amanecer','Salimos a las 8 a las Islas Ballestas. Lleven casaca: el viento en la lancha es fuerte. Vimos lobos marinos, pingüinos y el Candelabro.',5,'2026-03-04',['scene:mar:1','scene:desierto:4'],['u2','u3'],[{u:'u3',t:'¡Qué envidia! Lo agrego a mi lista.'}]),
      po('t1','Arequipa','u1','La ciudad blanca','Vista del Misti desde el mirador de Yanahuara. El rocoto relleno, obligatorio.',5,'2026-03-07',['scene:mont:11'],['u4']),
      po('t1','Cusco','u1','Dos días para aclimatarse','El primer día solo caminamos por San Blas y tomamos mate de coca. Vale la pena no apurarse antes de Machu Picchu.',5,'2026-03-10',['scene:city:2','scene:mont:3'],['u2']),
      po('t1','Machu Picchu','u2','Subimos al Huayna Picchu','Entradas compradas con un mes de anticipación. La subida es empinada pero la vista lo compensa todo.',5,'2026-03-12',['scene:mont:8','scene:selva:2','scene:mont:5'],['u1','u3','u4'],[{u:'u1',t:'El mejor día del viaje.'}]),
      po('t2','Bogotá','u3','Monserrate de mañana','Subimos en teleférico temprano para evitar la cola. Vista increíble de toda la ciudad.',4,'2026-07-15',['scene:mont:13'],['u1']),
      po('t2','Medellín','u3','Comuna 13 con guía local','El tour de grafiti lo hicimos con un guía del barrio. Recomendadísimo para entender la historia de la ciudad.',5,'2026-07-18',['scene:city:7'],['u1','u4']),
      po('t2','Cartagena','u4','Islas del Rosario','Un día completo en lancha. Comparen precios en el muelle y lleven efectivo.',4,'2026-07-23',['scene:mar:9','scene:mar:3'],['u3']),
      po('t2',null,'u1','Resumen del viaje','Doce días, tres ciudades y demasiadas arepas. Lo mejor: la gente.',5,'2026-07-25',['scene:selva:6'],['u3','u4'],[{u:'u4',t:'¿Cuándo es el próximo?'}]),
      po('t3','Mendoza','u2','Bodegas en bicicleta','Recorrimos tres bodegas en Maipú alquilando bici. Plan perfecto.',5,'2025-11-12',['scene:selva:10'],[])
    ],
    me:'u1',seen:{}
  };
}
const account=window.BitacoraAccount;
const realAccount=account.enabled && new URLSearchParams(location.search).get('demo')!=='1';
let S;
if (!realAccount) {
  try { S=JSON.parse(localStorage.getItem(K)); } catch {}
  if (!S?.users) S=seed();
  S.places.forEach(place=>{place.country=geo.country(place.country)?.name??place.country});
  S.seen=S.seen||{};
}
const preferenceKey=id=>K+':avatar:'+id;
function loadAvatarPreferences(id) {
  try { return JSON.parse(localStorage.getItem(preferenceKey(id)))||{}; } catch { return {}; }
}
const save=()=>{try{
  if (realAccount) {
    localStorage.setItem(preferenceKey(S.me),JSON.stringify({avatar:S.avatars?.[S.me],rhythm:!!S.rhythm}));
    return;
  }
  localStorage.setItem(K,JSON.stringify(S));
}catch(e){toast('No se pudo guardar en este navegador (¿fotos muy pesadas?). Los cambios siguen en esta pestaña.')}};
const ui={open:new Set(),cont:null,view:'home',trip:null,user:null,tab:'grid',mplace:null,pick:false,draft:null,back:null};
const U=id=>S.users.find(u=>u.id===id)||{name:'?',handle:'?',id};
const T=id=>S.trips.find(t=>t.id===id);
const uc=id=>UCOL[Math.max(0,S.users.findIndex(u=>u.id===id))%UCOL.length];
const av=(id,cls='')=>`<span class="av ${cls}" style="background:${uc(id)}" title="${esc(U(id).name)}">${esc(U(id).name[0])}</span>`;
const linked=(a,b)=>S.links.find(l=>(l.a===a&&l.b===b)||(l.a===b&&l.b===a));
const canSee=t=>t&&(t.members.includes(S.me)||t.privacy==='publico'||(t.privacy==='amigos'&&t.members.some(m=>linked(m,S.me))));
const isMember=t=>t&&t.members.includes(S.me);
function todayDate(){
  const now=new Date();
  return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
}
const fmt=d=>d?new Date(d+'T12:00').toLocaleDateString('es',{day:'numeric',month:'short',year:'numeric'}):'';
const ago=d=>{const n=Math.round((Date.now()-new Date(d+'T12:00'))/864e5);return n<1?'hoy':n<30?`hace ${n} d`:n<365?`hace ${Math.round(n/30)} mes${Math.round(n/30)>1?'es':''}`:fmt(d)};
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),3200)}

/* ---------- progreso y logros ---------- */
function hav(a,b){const r=Math.PI/180,dLa=(b.lat-a.lat)*r,dLo=(b.lng-a.lng)*r;const x=Math.sin(dLa/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dLo/2)**2;return 12742*Math.asin(Math.sqrt(x))}
function stats(u){
  const trips=S.trips.filter(t=>t.members.includes(u)),tids=new Set(trips.map(t=>t.id));
  const places=S.places.filter(p=>tids.has(p.trip)),posts=S.posts.filter(p=>p.author===u);
  const countries={};places.forEach(p=>countries[p.country]=(countries[p.country]||0)+1);
  const conts=new Set(places.map(contOf));
  let km=0;trips.forEach(t=>{const s=places.filter(p=>p.trip===t.id).sort((a,b)=>(a.date||'').localeCompare(b.date||''));for(let i=1;i<s.length;i++)km+=hav(s[i-1],s[i])});
  const photos=posts.reduce((n,p)=>n+(p.photos?.length||0),0);
  const hemis=places.some(p=>p.lat>0)&&places.some(p=>p.lat<0);
  const group=trips.some(t=>t.members.length>=3);
  const nc=Object.keys(countries).length;
  const pts=nc*100+places.length*20+posts.length*10+photos*5+conts.size*150;
  return{trips,places,posts,countries,nc,conts,km:Math.round(km),photos,hemis,group,pts};
}
function syncTripPlaces(){
  S.places=S.trips.filter(t=>t.location?.visited).map(t=>({
    id:t.id, trip:t.id, name:t.destination, country:geo.country(t.location.country)?.name??t.location.country,
    lat:t.location.lat, lng:t.location.lng, date:t.start,
  }));
  if(!S.places.some(p=>p.id===ui.mplace))ui.mplace=null;
}
const LEVELS=[[0,'Turista'],[300,'Explorador'],[800,'Trotamundos'],[1600,'Nómada'],[3000,'Leyenda']];
function level(p){let i=0;LEVELS.forEach((l,j)=>{if(p>=l[0])i=j});const nx=LEVELS[i+1];return{name:LEVELS[i][1],i,next:nx,pct:nx?Math.round((p-LEVELS[i][0])/(nx[0]-LEVELS[i][0])*100):100}}
function badges(s){
  const b=(id,icon,name,desc,cur,goal)=>({id,icon,name,desc,cur:Math.min(cur,goal),goal,done:cur>=goal});
  return[b('trip1','bag','Primer viaje','Crea tu primer viaje',s.trips.length,1),b('post1','pen','Primera historia','Publica tu primera entrada',s.posts.length,1),
    b('c3','flag','Coleccionista','Conoce 3 países',s.nc,3),b('c10','globe','Ciudadano del mundo','Conoce 10 países',s.nc,10),
    b('cont2','globe','Dos continentes','Visita 2 continentes',s.conts.size,2),b('p10','pin','Diez paradas','Registra 10 lugares',s.places.length,10),
    b('ph10','cam','Fotógrafo','Sube 10 fotos',s.photos,10),b('group','users','En manada','Viaja con 3 o más personas',s.group?1:0,1),
    b('eq','road','Cruza el ecuador','Lugares en ambos hemisferios',s.hemis?1:0,1),b('km5','road','5.000 km','Recorre 5.000 km en tus rutas',s.km,5000)];
}
function checkRewards(before){
  const s=stats(S.me),seen=new Set(S.seen[S.me]||(before?badges(before).filter(b=>b.done).map(b=>b.id):[])),bs=badges(s);
  const newC=before?Object.keys(s.countries).filter(c=>!before.countries[c]):[];
  const newB=bs.filter(b=>b.done&&!seen.has(b.id));
  const newA=before?AV_ACC.filter(x=>x.req(s)&&!x.req(before)).map(x=>x.name):[];
  S.seen[S.me]=bs.filter(b=>b.done).map(b=>b.id);save();
  if(before&&(newC.length||newB.length||newA.length))celebrate(newC,newB,s.pts-before.pts,level(before.pts).name!==level(s.pts).name?level(s.pts).name:null,newA);
}
function celebrate(cs,bs,pts,lvl,accs=[]){
  AV.party=1;
  const cols=['#ff5a4e','#ffb04a','#0a6cff','#2a9d6f','#0f0f0f'];
  const conf=Array.from({length:28},(_,i)=>`<i style="left:${(i*37)%100}%;background:${cols[i%5]};animation-delay:${(i%7)*.08}s"></i>`).join('');
  const title=cs.length?`¡Desbloqueaste ${esc(cs.join(' y '))}!`:bs.length?`¡Nuevo logro: ${esc(bs[0].name)}!`:`¡Tu viajero ganó ${esc(accs[0])}!`;
  modal(`<div style="position:relative"><div class="confetti">${conf}</div><div class="celebrate"><div class="md">${ico(cs.length?'flag':bs.length?bs[0].icon:'user')}</div><h2>${title}</h2>
  ${cs.length?`<p style="margin:0;color:var(--mut)">Ya se pinta en tu mapa.</p>`:''}
  ${bs.length&&cs.length?`<p style="margin:0">Además ganaste: <b>${bs.map(b=>esc(b.name)).join(', ')}</b></p>`:''}
  ${lvl?`<p style="margin:0">Subiste a nivel <b>${esc(lvl)}</b></p>`:''}
  ${accs.length&&(cs.length||bs.length)?`<p style="margin:0">Tu viajero ganó: <b>${accs.map(esc).join(', ')}</b></p>`:''}
  <div class="pts">+${pts} puntos</div><button class="btn pri" data-a="close" style="margin-top:8px">Seguir explorando</button></div></div>`);
}

/* ---------- mapa del inicio ---------- */
const { width: VW, height: VH, x: X, y: Y } = geo;
const V={x:0,y:0,w:VW},ptr=new Map();let mapReady=false,moved=0,pinch=0;
const svgEl=()=>$('#world');
function buildMap(){
  $('#country-shapes').innerHTML=geo.getShapes().map(({country,path})=>
    `<path class="c" data-c="${esc(country.name)}" fill-rule="evenodd" d="${path}"/>`,
  ).join('');
  const s=svgEl();
  s.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);moved=0;if(ptr.size===2)pinch=dist();try{s.setPointerCapture(e.pointerId)}catch(_){}});
  s.addEventListener('pointermove',e=>{
    if(!ptr.has(e.pointerId)){hoverTip(e.target);return}
    const prev=ptr.get(e.pointerId),k=V.w/s.clientWidth;ptr.set(e.pointerId,[e.clientX,e.clientY]);
    if(ptr.size===1){const dx=e.clientX-prev[0],dy=e.clientY-prev[1];moved+=Math.abs(dx)+Math.abs(dy);if(moved>4&&V.w<VW){V.x-=dx*k;V.y-=dy*k;apply()}}
    else if(ptr.size===2){const d=dist();if(pinch){const [a,b]=[...ptr.values()],u=toUnits((a[0]+b[0])/2,(a[1]+b[1])/2);zoomAt(pinch/d,u[0],u[1])}pinch=d;moved=99}
  });
  const up=e=>{if(!ptr.has(e.pointerId))return;ptr.delete(e.pointerId);if(ptr.size<2)pinch=0;if(moved<6&&e.type==='pointerup')tap(e)};
  s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up);
  s.addEventListener('pointerleave',()=>{if(!ptr.size&&!ui.mtip)$('#tip').classList.remove('on')});
  s.addEventListener('wheel',e=>{if(!e.ctrlKey&&V.w>=VW&&e.deltaY>0)return;if(!e.ctrlKey&&!e.altKey)return;e.preventDefault();const u=toUnits(e.clientX,e.clientY);zoomAt(Math.exp(e.deltaY*.01),u[0],u[1])},{passive:false});
  const ro=new ResizeObserver(()=>apply());ro.observe(s);
  mapReady=true;drawMap(homeFocus());
}
const dist=()=>{const [a,b]=[...ptr.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])||1};
const AR=()=>{const s=svgEl();return s&&s.clientWidth?s.clientHeight/s.clientWidth:VH/VW};
function toUnits(cx,cy){const r=svgEl().getBoundingClientRect();return[V.x+(cx-r.left)/r.width*V.w,V.y+(cy-r.top)/r.height*V.w*AR()]}
function zoomAt(f,ux,uy){const nw=Math.min(VW,Math.max(14,V.w*f)),q=nw/V.w;V.x=ux-(ux-V.x)*q;V.y=uy-(uy-V.y)*q;V.w=nw;apply()}
function apply(){
  const s=svgEl();if(!s)return;const h=V.w*AR();
  V.x=Math.min(Math.max(V.x,0),VW-V.w);V.y=h>=VH?(VH-h)/2:Math.min(Math.max(V.y,0),VH-h);
  s.setAttribute('viewBox',`${V.x.toFixed(2)} ${V.y.toFixed(2)} ${V.w.toFixed(2)} ${h.toFixed(2)}`);
  s.style.touchAction=V.w<VW-.5?'none':'pan-y';
  const k=(s.clientWidth||600)/V.w,r=Math.max(3,Math.min(4.5,s.clientWidth/150))/k;
  s.querySelectorAll('.pin').forEach(p=>{p.setAttribute('r',(p.classList.contains('on')?r*1.6:r).toFixed(3));p.setAttribute('stroke-width',(1.6/k).toFixed(3))});
}
function showTip(html){const t=$('#tip');t.innerHTML=html;t.classList.add('on')}
function tipFor(c){const n=stats(S.me).countries[c];return n?`<b>${esc(c)}</b> · ${n} lugar${n>1?'es':''}`:`${esc(c)} · por descubrir`}
function hoverTip(el){if(ui.mtip)return;if(el?.dataset?.c)showTip(tipFor(el.dataset.c));else if(el?.classList?.contains('pin')){const p=S.places.find(x=>x.id===el.dataset.id);if(p)showTip(`<b>${esc(p.name)}</b> · ${esc(T(p.trip).title)}`)}}
function tap(e){
  if(ui.pick){
    const [ux,uy]=toUnits(e.clientX,e.clientY),lng=ux-180,lat=90-uy;
    if(lng>=-180&&lng<=180&&lat>=-90&&lat<=90)finishPick([lng,lat],geo.countryAt(lng,lat)?.name??'');
    return;
  }
  const el=document.elementFromPoint(e.clientX,e.clientY);
  if(el?.classList.contains('pin')){ui.mplace=el.dataset.id;drawMap();placeCard();return}
  if(el?.dataset?.c){ui.mtip=1;showTip(tipFor(el.dataset.c));clearTimeout(tap.h);tap.h=setTimeout(()=>{ui.mtip=0;$('#tip').classList.remove('on')},2600)}
}
function homeFocus(){const pl=stats(S.me).places;if(!pl.length||innerWidth>=700)return{center:[0,14],zoom:1};const ln=pl.map(p=>p.lng),la=pl.map(p=>p.lat);return{center:[(Math.min(...ln)+Math.max(...ln))/2,(Math.min(...la)+Math.max(...la))/2],zoom:2.2}}
function drawMap(focus){
  if(!mapReady)return;
  const s=stats(S.me);
  $('#country-shapes').querySelectorAll('.c').forEach(p=>p.classList.toggle('visited',Boolean(s.countries[p.dataset.c])));
  $('#pins').innerHTML=s.places.map(p=>`<circle class="pin${p.id===ui.mplace?' on':''}" data-id="${p.id}" cx="${X(p.lng).toFixed(5)}" cy="${Y(p.lat).toFixed(5)}" r="1"/>`).join('');
  if(focus){const w=VW/focus.zoom,h=w*AR();V.w=w;V.x=X(focus.center[0])-w/2;V.y=Y(focus.center[1])-h/2}
  apply();
}
function initMap(){try{buildMap()}catch(err){$('#world').outerHTML='<div class="empty">No se pudo dibujar el mapa.</div>';console.error(err)}}
function finishPick(c,country){if(!c)return;if(ui.tripPick){finishTripPick(c,country);return}setPick(false);placeForm({...ui.draft,lng:+c[0].toFixed(4),lat:+c[1].toFixed(4),country:country||ui.draft?.country||''})}
function setPick(on){ui.pick=on;$('#banner').classList.toggle('on',on);if(on){go('home');$('#mapblock').scrollIntoView({behavior:'smooth'})}}
function placeCard(){
  const p=S.places.find(x=>x.id===ui.mplace);if(!p){$('#mcard').innerHTML='';return}
  const ps=S.posts.filter(x=>x.place===p.id&&canSee(T(x.trip)));const ph=ps.flatMap(x=>x.photos.map(s=>[x.id,s]));
  $('#mcard').innerHTML=`<div class="pcard"><div><b>${esc(p.name)}</b> <span style="color:var(--mut)">· ${esc(p.country)}</span><br><small style="color:var(--mut)">${esc(T(p.trip).title)} · ${fmt(p.date)}${realAccount?'':` · ${ps.length} publicación${ps.length===1?'':'es'}`}</small></div><button class="link" data-a="trip" data-id="${p.trip}">Ver viaje</button>${ph.length?`<div class="thumbs">${ph.map(([id,s])=>`<img src="${src(s)}" alt="Foto en ${esc(p.name)}" data-a="post" data-id="${id}">`).join('')}</div>`:''}</div>`;
}
function progress(){
  const s=stats(S.me),lv=level(s.pts),pct=Math.max(1,Math.round(s.nc/TOTAL*100));
  $('#hi').textContent='Hola, '+U(S.me).name.split(' ')[0];
  $('#lvl').innerHTML=`<i></i>${esc(lv.name)} · ${s.pts} pts`;
  $('#prog').innerHTML=`<div class="progress"><div class="big">${s.nc}<small> / ${TOTAL} países</small></div><div><div class="bar"><i style="width:${pct}%"></i></div><div class="meta"><span>${s.nc?`Conoces el ${pct}% del mundo`:'Registra tu primer lugar para empezar'}</span><span>${s.places.length} lugares · ${s.km.toLocaleString('es')} km</span></div></div></div>
  <div class="conts">${CONTS.map(c=>`<span class="cont${s.conts.has(c)?' on':''}">${c}</span>`).join('')}</div>
  ${lv.next?`<div style="padding:14px 4px 0"><div class="meta" style="margin:0 0 6px"><span>Próximo nivel: <b style="color:var(--ink)">${lv.next[1]}</b></span><span>${lv.next[0]-s.pts} pts</span></div><div class="bar" style="height:5px"><i style="width:${lv.pct}%;background:var(--ink)"></i></div></div>`:''}`;
}

/* ---------- bailes del avatar ---------- */
const BPM=112;
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const DANCES=[
  {id:'floss',name:'Floss',req:()=>true,txt:'',f(b){const f=Math.sin(Math.PI*b),c=Math.cos(Math.PI*b);
    return{hx:-f*.09,roll:f*.07,y:Math.abs(f)*.02,arm:{'-1':{z:-.2+f*.6,x:c*.75},'1':{z:.2+f*.6,x:-c*.75}},head:{roll:-f*.08}}}},
  {id:'shuffle',name:'Paso lateral',req:()=>true,txt:'',f(b){const s=Math.sin(Math.PI*b/2),ph=Math.floor(b)%2?1:-1,u=Math.abs(Math.sin(Math.PI*b));
    return{hx:s*.28,y:u*.05,roll:-s*.08,leg:{[ph]:{x:-.35*u,lift:.12*u},[-ph]:{x:.1*u,lift:0}},arm:{'-1':{z:-.3-u*.35,x:-.6},'1':{z:.3+u*.35,x:-.6}}}}},
  {id:'ola',name:'Manos arriba',req:s=>s.trips.length>=1,txt:'Crea tu primer viaje',f(b){const s=Math.sin(Math.PI*b);
    return{arm:{'-1':{z:-2.6+s*.35,x:0},'1':{z:2.6+s*.35,x:0}},roll:s*.12,hx:s*.07,y:Math.abs(Math.cos(Math.PI*b))*.06,head:{roll:s*.15}}}},
  {id:'griddy',name:'Griddy',req:s=>s.nc>=3,txt:'Conoce 3 países',f(b){const ph=Math.floor(b)%2?1:-1,s=Math.abs(Math.sin(Math.PI*b));
    return{y:s*.07,lean:.2,leg:{[ph]:{x:-.65*s,lift:.07*s},[-ph]:{x:.08,lift:0}},arm:{'-1':{z:-.3,x:ph*1.05*s},'1':{z:.3,x:-ph*1.05*s}},head:{pitch:-.1}}}},
  {id:'robot',name:'Robot',req:s=>level(s.pts).i>=1,txt:'Llega al nivel Explorador',f(b){const st=Math.floor(b*2)%8,q=[[0,1.57,0],[.45,1.57,1.57],[.45,0,1.57],[-.45,0,0],[-.45,1.57,0],[0,1.57,1.57],[0,0,0],[0,.8,.8]][st];
    return{yaw:q[0],arm:{'-1':{z:-.2,x:-q[1]},'1':{z:.2,x:-q[2]}},head:{yaw:-q[0]*1.1,pitch:st%2?.12:-.05}}}},
  {id:'disco',name:'Disco retro',bpm:114,style:'disco',req:()=>true,txt:'',f(b){
    const ph=Math.floor(b/8)%2,k=Math.floor(b/2)%2?1:-1,u=Math.abs(Math.sin(Math.PI*b)),sw=Math.sin(Math.PI*b/2);
    if(ph===0){/* señalar arriba en diagonal, alternando lados, con la otra mano en la cadera */
      return{hx:sw*.16,y:u*.05,roll:-sw*.1,leg:{[k]:{x:-.2*u,lift:.08*u},[-k]:{x:0,lift:0}},arm:{[k]:{z:k*2.45,x:-.25},[-k]:{z:-k*.75,x:.35}},head:{yaw:k*.25,pitch:-.1,roll:-k*.08}}}
    /* giro de brazos al frente y paso cruzado */
    const r=Math.sin(Math.PI*b*2);
    return{hx:sw*.2,y:u*.06,yaw:sw*.25,roll:sw*.06,leg:{[k]:{x:-.35*u,lift:.1*u},[-k]:{x:.1*u,lift:0}},arm:{'-1':{z:-.35+r*.35,x:-1.35+r*.25},'1':{z:.35+r*.35,x:-1.35-r*.25}},head:{roll:r*.08}}}},
  {id:'dab',name:'Dab',req:s=>s.conts.size>=2,txt:'Visita 2 continentes',f(b){const k=Math.floor(b/2)%2?1:-1,p=(b%2)/2,d=p<.15?smooth(p/.15):p<.6?1:1-smooth((p-.6)/.2),u=Math.abs(Math.sin(Math.PI*b));
    return{y:u*.04*(1-d),arm:{[k]:{z:k*(.18+2.15*d),x:-.25*d},[-k]:{z:-k*(.18-1.5*d),x:-1.25*d}},head:{pitch:.4*d,yaw:k*.3*d,roll:-k*.15*d},roll:k*.06*d}}}
];
const danceOpen=s=>DANCES.filter(d=>d.req(s)).map(d=>d.id);
function dancePose(t){
  const D=AV.dance;if(!D)return null;
  const dz=DANCES.find(x=>x.id===D.id),b=MIC.on?MIC.b:MUS.url&&!MUS.el.paused?Math.max(0,MUS.el.currentTime-MUS.off)*MUS.bpm/60:(t-D.t0)/1000*(dz.bpm||BPM)/60,w=D.stop?1-smooth((t-D.stop)/350):smooth((t-D.t0)/350);
  if(D.stop&&w<=0){AV.dance=null;return null}
  const amp=MIC.on?MIC.amp:1;
  return{w:w*amp,...dz.f(b)};
}
/* escuchar: detecta el ritmo de lo que suena cerca (YouTube, Spotify, parlantes) por el micrófono.
   El audio se analiza en este navegador; no se graba ni se envía a ningún lado. */
const MIC={on:false,request:0,pending:false,stream:null,ctx:null,an:null,buf:null,hist:[],ints:[],lastOn:0,period:.5,b:0,amp:0,heard:0,level:0,t:0,auto:true,count:0};
async function micStart(){
  if (MIC.pending) return;
  const request=++MIC.request;
  MIC.pending=true;
  let stream;
  try {
    stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
  } catch {
    if (request===MIC.request && S) avSay('Necesito permiso para usar el micrófono.',4200);
    return;
  } finally {
    if (request===MIC.request) MIC.pending=false;
  }
  if (request!==MIC.request || !S || ui.view!=='home') {
    stream.getTracks().forEach(track=>track.stop());
    return;
  }
  MIC.stream=stream;
  MIC.ctx=MIC.ctx||new (window.AudioContext||window.webkitAudioContext)();MIC.ctx.resume();
  const src=MIC.ctx.createMediaStreamSource(MIC.stream);MIC.an=MIC.ctx.createAnalyser();MIC.an.fftSize=1024;MIC.an.smoothingTimeConstant=.2;src.connect(MIC.an);
  MIC.buf=new Uint8Array(MIC.an.frequencyBinCount);Object.assign(MIC,{on:true,hist:[],ints:[],lastOn:0,b:0,amp:0,heard:0,count:0,t:performance.now()});
  MUS.el.pause();beatStop();
  if(!AV.dance||AV.dance.stop){const ok=danceOpen(stats(S.me));AV.dance={id:ok.includes('disco')?'disco':ok[0],t0:performance.now()}}
  avSay('¡Pon música, te estoy escuchando!',2600);danceBar();
}
function micStop(){MIC.on=false;MIC.stream?.getTracks().forEach(t=>t.stop());MIC.stream=null;danceBar()}
function micTick(now){
  if(!MIC.on||!MIC.an)return;
  const dt=Math.min(.1,(now-MIC.t)/1000);MIC.t=now;
  MIC.an.getByteFrequencyData(MIC.buf);
  const hz=MIC.ctx.sampleRate/MIC.an.fftSize,lo=Math.max(1,Math.round(40/hz)),hi=Math.max(lo+1,Math.round(180/hz));
  let e=0;for(let i=lo;i<=hi;i++)e+=MIC.buf[i];e/=(hi-lo+1)*255;
  let all=0;for(let i=1;i<MIC.buf.length/2;i++)all+=MIC.buf[i];MIC.level=all/(MIC.buf.length/2)/255;
  MIC.hist.push(e);if(MIC.hist.length>50)MIC.hist.shift();
  const avg=MIC.hist.reduce((a,b)=>a+b,0)/MIC.hist.length,s=now/1000;
  if(e>avg*1.28&&e>.12&&s-MIC.lastOn>.27){
    if(MIC.lastOn){let d=s-MIC.lastOn;while(d>.86)d/=2;while(d<.33)d*=2;MIC.ints=[...MIC.ints,d].slice(-12);
      const so=[...MIC.ints].sort((a,b)=>a-b);MIC.period=MIC.period*.7+so[so.length>>1]*.3}
    MIC.lastOn=s;MIC.heard=s;
    const f=MIC.b%1;MIC.b+=f>.5?(1-f)*.5:-f*.5;
  }
  MIC.b+=dt/MIC.period;
  const live=s-MIC.heard<2.5&&MIC.level>.04;
  MIC.amp+=((live?1:0)-MIC.amp)*.06;
  /* modo sorpresa: cambia de baile cada 16 tiempos */
  const beatN=Math.floor(MIC.b);
  if(MIC.auto&&live&&beatN>=MIC.count+16){MIC.count=beatN;const ok=danceOpen(stats(S.me)).filter(x=>x!==AV.dance?.id);if(ok.length){AV.dance={id:ok[Math.floor(Math.random()*ok.length)],t0:now};danceBar()}}
  const lv=$('#miclvl');if(lv)lv.style.width=Math.min(100,MIC.level*260)+'%';
  const st=$('#micst');if(st)st.textContent=live?`~${Math.round(60/MIC.period)} BPM`:'Esperando música…';
}
/* tu música: un archivo del propio dispositivo, solo se reproduce en este navegador */
const MUS={el:new Audio(),url:null,name:'',bpm:110,off:0,taps:[]};
MUS.el.loop=true;
function musLoad(file){
  if(!file)return;if(MUS.url)URL.revokeObjectURL(MUS.url);
  MUS.url=URL.createObjectURL(file);MUS.name=file.name.replace(/\.[^.]+$/,'');MUS.el.src=MUS.url;MUS.off=0;MUS.taps=[];
  beatStop();avSay('¡Elige un baile y le damos play!',2200);danceBar();
}
function musClear(){MUS.el.pause();if(MUS.url)URL.revokeObjectURL(MUS.url);MUS.url=null;MUS.name='';MUS.el.removeAttribute('src');danceBar()}
function musTap(){
  const now=MUS.el.paused?performance.now()/1000:MUS.el.currentTime;MUS.taps=[...MUS.taps.filter(x=>now-x<3&&now>x),now].slice(-6);
  if(MUS.taps.length>=3){const d=(MUS.taps.at(-1)-MUS.taps[0])/(MUS.taps.length-1);MUS.bpm=Math.round(Math.min(200,Math.max(60,60/d)))}
  if(!MUS.el.paused)MUS.off=now%(60/MUS.bpm);danceBar();
}
/* ritmo generado (sin música con derechos) */
const BEAT={ctx:null,timer:0,next:0,step:0,on:false};
function beatStart(){
  const dz=AV.dance&&DANCES.find(x=>x.id===AV.dance.id),bpm=dz?.bpm||BPM,disco=dz?.style==='disco';
  try{BEAT.ctx=BEAT.ctx||new (window.AudioContext||window.webkitAudioContext)();BEAT.ctx.resume()}catch(e){return}
  clearInterval(BEAT.timer);BEAT.next=BEAT.ctx.currentTime+.05;BEAT.step=0;
  const c=BEAT.ctx,sp=60/bpm/2;
  const kick=tm=>{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(140,tm);o.frequency.exponentialRampToValueAtTime(42,tm+.18);g.gain.setValueAtTime(.55,tm);g.gain.exponentialRampToValueAtTime(.001,tm+.3);o.connect(g).connect(c.destination);o.start(tm);o.stop(tm+.32)};
  const noise=(tm,len,freq,vol)=>{const n=c.createBuffer(1,c.sampleRate*len,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=n;f.type='highpass';f.frequency.value=freq;g.gain.setValueAtTime(vol,tm);g.gain.exponentialRampToValueAtTime(.001,tm+len);s.connect(f).connect(g).connect(c.destination);s.start(tm)};
  const bass=(tm,n)=>{const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=[55,55,65.4,49][n];g.gain.setValueAtTime(.18,tm);g.gain.exponentialRampToValueAtTime(.001,tm+.25);o.connect(g).connect(c.destination);o.start(tm);o.stop(tm+.26)};
  BEAT.timer=setInterval(()=>{while(BEAT.next<c.currentTime+.12){const s=BEAT.step%16,tm=BEAT.next;
    if(disco){const root=[82.4,65.4,73.4,61.7][Math.floor(BEAT.step/16)%4];
      if(s%4===0)kick(tm);if(s%8===4)noise(tm,.12,1200,.4);if(s%2)noise(tm,.16,6500,.13);else noise(tm,.03,8000,.06);
      const o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=s%2?root*2:root;g.gain.setValueAtTime(.07,tm);g.gain.exponentialRampToValueAtTime(.001,tm+.2);const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=900;o.connect(f).connect(g).connect(c.destination);o.start(tm);o.stop(tm+.21)}
    else{if(s%4===0)kick(tm);if(s%8===4)noise(tm,.18,1500,.35);noise(tm,.04,7000,s%2?.08:.14);if(s%4===2)bass(tm,Math.floor(BEAT.step/16)%4)}
    BEAT.step++;BEAT.next+=sp}},25);
  BEAT.on=true;
}
function beatStop(){clearInterval(BEAT.timer);BEAT.on=false}
function danceStart(id){
  const s=stats(S.me),d=DANCES.find(x=>x.id===id);
  if(!d.req(s)){avSay(`Para bailar ${d.name}: ${d.txt.toLowerCase()}.`);return}
  if(AV.dance&&AV.dance.id===id&&!AV.dance.stop){danceStop();return}
  if(MIC.on){MIC.auto=false;AV.dance={id,t0:performance.now()};avSay(d.name+'!',1400);danceBar();return}
  AV.dance={id,t0:performance.now()};AV.anim=null;
  if(MUS.url){MUS.el.play().catch(()=>avSay('Toca de nuevo para reproducir tu música.'))}else if(S.rhythm)beatStart();
  avSay(d.name+'!',1400);
  danceBar();
}
function danceStop(){MIC.request++;MIC.pending=false;if(MIC.on)micStop();if(AV.dance&&!AV.dance.stop)AV.dance.stop=performance.now();beatStop();MUS.el.pause();danceBar()}
function danceBar(){
  const el=$('#dancebar');if(!el)return;const s=stats(S.me),cur=AV.dance&&!AV.dance.stop?AV.dance.id:null;
  el.innerHTML=`<div class="dchips">${DANCES.map(d=>{const ok=d.req(s);return `<button class="dchip${cur===d.id?' on':''}${ok?'':' lock'}" data-a="dance" data-id="${d.id}" aria-pressed="${cur===d.id}" title="${ok?'':esc(d.txt)}">${ok?'':ico('lock','style="width:13px;height:13px"')}${esc(d.name)}</button>`}).join('')}<button class="dchip mchip${MUS.url?' on':''}" data-a="musfile">${ico('music','style="width:13px;height:13px"')}Tu música</button><button class="dchip mchip${MIC.on?' on':''}" data-a="mic">${ico('mic','style="width:13px;height:13px"')}Escuchar</button></div>
  ${MIC.on?`<div class="mrow"><span class="micdot"></span><span class="mname" id="micst">Esperando música…</span><span class="lvl2"><i id="miclvl"></i></span><button class="link" data-a="micauto">${MIC.auto?'Sorpresa: sí':'Sorpresa: no'}</button><button class="link" data-a="mic">Apagar</button></div>`:''}
  ${MUS.url?`<div class="mrow"><span class="mname" title="${esc(MUS.name)}">${esc(MUS.name)}</span><span class="bpm"><button data-a="bpm" data-id="-1" aria-label="Menos tempo">−</button><b>${MUS.bpm}</b> BPM<button data-a="bpm" data-id="1" aria-label="Más tempo">+</button></span><button class="link" data-a="mustap" title="Toca al ritmo de la canción">Marcar ritmo</button><button class="link" data-a="musclear" aria-label="Quitar canción">Quitar</button></div>`:''}`;
  const rb=$('#rbtn');if(rb){rb.hidden=el.hidden||!!MUS.url||MIC.on;rb.classList.toggle('on',!!S.rhythm);rb.setAttribute('aria-pressed',!!S.rhythm)}
}

/* ---------- avatar 3D (WebGL propio, sin librerías) ---------- */
const AV_SKIN=['#f9d9c5','#f1c19c','#d9a074','#a86f48','#6e4429'];
const AV_HAIR=['#2b1d16','#5a3825','#a8652f','#e3b55f','#d9d9d9','#d9473b'];
const AV_SHIRT=['#ff5a4e','#0a6cff','#2a9d6f','#f4b400','#1b1b1b','#f4f4f4','#8e5cf0'];
const AV_PANTS=['#2f3e57','#5b4636','#1b1b1b','#c8b38a'];
const AV_STYLES=[['corto','Corto'],['largo','Largo'],['mono','Con moño'],['rapado','Rapado']];
/* Accesorios: cada uno se gana con un logro o un nivel */
const AV_ACC=[
  {id:'gorra',kind:'hat',name:'Gorra',req:()=>true,txt:'Disponible desde el inicio'},
  {id:'explorador',kind:'hat',name:'Sombrero de explorador',req:s=>level(s.pts).i>=1,txt:'Llega al nivel Explorador'},
  {id:'lana',kind:'hat',name:'Gorro de lana',req:s=>s.conts.size>=2,txt:'Visita 2 continentes'},
  {id:'mochila',kind:'acc',name:'Mochila',req:s=>s.trips.length>=1,txt:'Crea tu primer viaje'},
  {id:'bandera',kind:'acc',name:'Bandera',req:s=>s.nc>=3,txt:'Conoce 3 países'},
  {id:'camara',kind:'acc',name:'Cámara de fotos',req:s=>s.photos>=10,txt:'Sube 10 fotos'},
  {id:'medalla',kind:'acc',name:'Medalla',req:s=>level(s.pts).i>=2,txt:'Llega al nivel Trotamundos'},
  {id:'maleta',kind:'acc',name:'Maleta con stickers',req:()=>true,txt:'Un sticker por cada país que conoces'}];
const accOpen=s=>AV_ACC.filter(a=>a.req(s)).map(a=>a.id);
function avOf(id){
  S.avatars=S.avatars||{};
  const PRE={u1:{skin:1,hair:1,style:'largo',shirt:0,pants:0,hat:'explorador'},u2:{skin:2,hair:0,style:'corto',shirt:1,pants:3,hat:'gorra'},u3:{skin:0,hair:3,style:'mono',shirt:2,pants:0,hat:'lana'},u4:{skin:3,hair:0,style:'rapado',shirt:3,pants:2,hat:'gorra'}};
  if(!S.avatars[id]&&PRE[id])S.avatars[id]={...PRE[id],off:{}};
  if(!S.avatars[id]){const h=[...id].reduce((n,c)=>n*31+c.charCodeAt(0)>>>0,7);
    S.avatars[id]={skin:h%5,hair:(h>>>3)%4,style:AV_STYLES[(h>>>5)%3][0],shirt:(h>>>7)%7,pants:(h>>>9)%4,hat:'gorra',off:{}}}
  return S.avatars[id];
}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
/* matemáticas 4x4 en orden de columnas */
const M={
  mul(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o},
  T:(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],
  S:(x,y,z)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1],
  RX(a){const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]},
  RY(a){const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]},
  RZ(a){const c=Math.cos(a),s=Math.sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]},
  persp(f,asp,n,fa){const t=1/Math.tan(f/2);return[t/asp,0,0,0,0,t,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0]},
  look(e,t){const sub=(a,b)=>a.map((v,i)=>v-b[i]),nrm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
    const z=nrm(sub(e,t)),x=nrm(cr([0,1,0],z)),y=cr(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dt(x,e),-dt(y,e),-dt(z,e),1]},
  nmat(m){const c0=[m[0],m[1],m[2]],c1=[m[4],m[5],m[6]],c2=[m[8],m[9],m[10]],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];return[...cr(c1,c2),...cr(c2,c0),...cr(c0,c1)]}
};
const AV={gl:null,meshes:{},yaw:-.35,vel:0,look:[0,0],lookT:[0,0],anim:null,raf:0,run:false,t0:performance.now(),blink:0,drag:null,bubbleT:0};
function avInit(){
  const cv=$('#avatar');if(!cv)return;
  const gl=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true});
  if(!gl){$('#avcard').classList.add('nogl');return}
  AV.gl=gl;
  const sh=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(s);return s};
  const p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec3 p;attribute vec3 n;uniform mat4 uVP,uM;uniform mat3 uN;varying vec3 vN,vW;void main(){vec4 w=uM*vec4(p,1.);vW=w.xyz;vN=uN*n;gl_Position=uVP*w;}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec3 vN,vW;uniform vec3 uC,uE;uniform float uA,uSp,uFlat;void main(){if(uFlat>.5){gl_FragColor=vec4(uC*uA,uA);return;}vec3 N=normalize(vN);vec3 L=normalize(vec3(.35,.75,.95));vec3 V=normalize(uE-vW);vec3 H=normalize(L+V);float d=max(dot(N,L),0.);float f=max(dot(N,normalize(vec3(-.7,.1,.4))),0.)*.25;float hemi=mix(.62,1.,N.y*.5+.5);float sp=pow(max(dot(N,H),0.),46.)*uSp;float rim=pow(1.-max(dot(N,V),0.),3.)*.18;vec3 c=uC*(.5*hemi+.6*d+f)+vec3(sp+rim);gl_FragColor=vec4(c*uA,uA);}'));
  gl.linkProgram(p);gl.useProgram(p);AV.p=p;
  AV.u={};['uVP','uM','uN','uC','uE','uA','uSp','uFlat'].forEach(k=>AV.u[k]=gl.getUniformLocation(p,k));
  AV.ap=gl.getAttribLocation(p,'p');AV.an=gl.getAttribLocation(p,'n');
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  /* superelipsoides: con dos exponentes salen esferas, cubos redondeados, cilindros y discos */
  [['ball',1,1],['box',.3,.3],['soft',.6,.6],['head',.5,.68],['cyl',.15,1],['hair',.7,.8]].forEach(([k,e1,e2])=>AV.meshes[k]=superMesh(e1,e2));
  const ro=new ResizeObserver(()=>avSize());ro.observe(cv);avSize();
  cv.addEventListener('pointerdown',e=>{AV.drag={x:e.clientX,last:e.clientX,t:performance.now(),moved:0};AV.vel=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();AV.lookT=[Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2)),Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.4)*2))];
    if(AV.drag){const dx=e.clientX-AV.drag.last;AV.drag.last=e.clientX;AV.drag.moved+=Math.abs(dx);AV.yaw+=dx*.012;AV.vel=dx*.012}});
  const up=e=>{if(!AV.drag)return;const tap=AV.drag.moved<6;AV.drag=null;if(tap&&e.type==='pointerup'){if(AV.dance&&!AV.dance.stop)danceStop();else avPoke()}};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('pointerleave',()=>AV.lookT=[0,0]);
  cv.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();avPoke()}if(e.key==='ArrowLeft')AV.vel=-.08;if(e.key==='ArrowRight')AV.vel=.08});
  const io=new IntersectionObserver(es=>{AV.visible=es[0].isIntersecting;avLoop()});io.observe(cv);
}
function superMesh(e1,e2){
  const gl=AV.gl,nu=40,nv=28,P=[],N=[],I=[],sp=(v,e)=>Math.sign(v)*Math.abs(v)**e;
  for(let j=0;j<=nv;j++){const v=-Math.PI/2+Math.PI*j/nv,cv=Math.cos(v),sv=Math.sin(v);
    for(let i=0;i<=nu;i++){const u=-Math.PI+2*Math.PI*i/nu,cu=Math.cos(u),su=Math.sin(u);
      P.push(sp(cv,e1)*sp(cu,e2),sp(sv,e1),sp(cv,e1)*sp(su,e2));
      let n=[sp(cv,2-e1)*sp(cu,2-e2),sp(sv,2-e1),sp(cv,2-e1)*sp(su,2-e2)];const l=Math.hypot(...n)||1;N.push(n[0]/l,n[1]/l,n[2]/l)}}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;I.push(a,a+1,b,a+1,b+1,b)}
  const mk=(d,t)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};
  return{p:mk(new Float32Array(P),gl.ARRAY_BUFFER),n:mk(new Float32Array(N),gl.ARRAY_BUFFER),i:mk(new Uint16Array(I),gl.ELEMENT_ARRAY_BUFFER),c:I.length};
}
function avSize(){const cv=$('#avatar');if(!cv||!AV.gl)return;const d=Math.min(2,devicePixelRatio||1);cv.width=Math.max(1,Math.round(cv.clientWidth*d));cv.height=Math.max(1,Math.round(cv.clientHeight*d));avFrame()}
function avLoop(){if(AV.raf||!AV.gl)return;const go=()=>{AV.raf=0;if(!(AV.visible&&ui.view==='home'))return;avFrame();AV.raf=requestAnimationFrame(go)};AV.raf=requestAnimationFrame(go)}
function avPlay(type){AV.anim={type,t:performance.now()}}
function avPoke(){const k=['jump','wave','spin','wave','jump'][Math.floor(Math.random()*5)];avPlay(k);avSay()}
function avSay(text,ms=3400){
  const s=stats(S.me),lv=level(s.pts),miss=CONTS.filter(c=>!s.conts.has(c));
  const last=[...s.places].sort((a,b)=>(b.date||'').localeCompare(a.date||''))[0];
  const lock=AV_ACC.find(a=>!a.req(s));
  const opts=[s.nc?`¡Ya conocemos ${s.nc} país${s.nc>1?'es':''}!`:'¡Llévame a mi primer viaje!',
    lv.next?`Nos faltan ${lv.next[0]-s.pts} pts para ser ${lv.next[1]}.`:'¡Somos leyenda!',
    miss.length?`¿Y si vamos a ${miss[Math.floor(Math.random()*miss.length)]}?`:'¡Pisamos todos los continentes!',
    last?`Extraño ${last.name}…`:'Mi maleta está vacía.',
    lock?`Quiero ${lock.name.toLowerCase()}: ${lock.txt.toLowerCase()}.`:'¡Tengo todos los accesorios!',
    `${s.km.toLocaleString('es')} km recorridos y contando.`];
  const b=$('#bubble');if(!b)return;b.textContent=text||opts[Math.floor(Math.random()*opts.length)];b.classList.add('on');
  clearTimeout(AV.bubbleT);AV.bubbleT=setTimeout(()=>b.classList.remove('on'),ms);
}
function avParts(t){
  const a=avOf(S.me),s=stats(S.me),open=new Set(accOpen(s)),on=id=>open.has(id)&&!a.off[id];
  const skin=AV_SKIN[a.skin],hair=AV_HAIR[a.hair],shirt=AV_SHIRT[a.shirt],pants=AV_PANTS[a.pants];
  const out=[],put=(m,mat,col,o={})=>out.push({m,mat,col,...o});
  const X=(...ms)=>ms.reduce((p,c)=>M.mul(p,c));
  /* animación */
  let jy=0,sq=1,spin=0,wave=0,an=AV.anim;
  if(an){const p=(t-an.t)/({jump:800,wave:1600,spin:1000}[an.type]);
    if(p>=1)AV.anim=null;
    else if(an.type==='jump'){jy=p<.75?Math.sin(Math.PI*p/.75)*.55:0;sq=p<.08?1-p*2:p>.75?1-Math.sin(Math.PI*(p-.75)/.25)*.12:1}
    else if(an.type==='spin'){spin=(1-(1-p)**3)*Math.PI*2;jy=Math.sin(Math.PI*p)*.25}
    else wave=Math.sin(Math.PI*Math.min(1,p*3))*(p<.85?1:(1-p)/.15)}
  const ts=t/1000,breath=1+Math.sin(ts*2.2)*.012,sway=Math.sin(ts*1.3)*.035;
  const P=dancePose(t)||{w:0},w=P.w,g=(v)=>(v||0)*w,A=sd=>P.arm?.[sd]||{z:sd*.18,x:0},Lg=sd=>P.leg?.[sd]||{x:0,lift:0},Hh=P.head||{};
  const root=X(M.RY(AV.yaw+spin+g(P.yaw)),M.T(g(P.hx),jy+g(P.y),0),M.S(1/Math.sqrt(sq),sq,1/Math.sqrt(sq)));
  const body=X(root,M.T(0,.44,0),M.RZ(g(P.roll)),M.RX(g(P.lean)),M.T(0,-.44,0));
  /* base y sombra */
  put('cyl',X(M.T(0,0,0),M.S(.62-jy*.3,.003,.42-jy*.2)),'#000000',{flat:1,a:dark()?.35:.1});
  put('cyl',X(M.T(.86,0,.2),M.S(.36,.003,.2)),'#000000',{flat:1,a:dark()?.3:.08});
  /* piernas y zapatos */
  [-1,1].forEach(sd=>{const L=Lg(sd),hip=X(root,M.T(sd*.17,.44+g(L.lift),0),M.RX(g(L.x)));put('soft',X(hip,M.T(0,-.14,0),M.S(.15,.2,.16)),pants);put('box',X(hip,M.T(0,-.36,.04),M.S(.17,.08,.21)),'#2a2a2a',{sp:.5})});
  /* torso */
  put('soft',X(body,M.T(0,.5,0),M.S(.37,.14,.27)),pants);
  put('soft',X(body,M.T(0,.78,0),M.S(.38,.3*breath,.28)),shirt,{sp:.35});
  /* brazos (pivote en el hombro) */
  [-1,1].forEach(sd=>{const raise=sd<0?wave*2.5:0,osc=sd<0&&wave?Math.sin(ts*14)*.35*wave:0;
    const a0=sd*(.18+raise)+osc,Ad=A(sd);const sh=X(body,M.T(sd*.43,.98,0),M.RZ(a0+(Ad.z-a0)*w),M.RX(Ad.x*w));
    put('soft',X(sh,M.T(0,-.24,0),M.S(.1,.26,.11)),shirt,{sp:.35});put('ball',X(sh,M.T(0,-.5,0),M.S(.095,.095,.095)),skin);
    if(sd>0&&on('bandera')){put('cyl',X(sh,M.T(0,-.25,.06),M.S(.016,.48,.016)),'#8a6a45');put('box',X(sh,M.T(.17,.08,.06),M.RY(Math.sin(ts*3)*.25),M.S(.17,.11,.012)),'#ff5a4e',{sp:.2})}});
  /* accesorios del cuerpo */
  if(on('mochila')){put('box',X(body,M.T(0,.8,-.37),M.S(.29,.33,.13)),'#c8873a',{sp:.2});put('box',X(body,M.T(0,.98,-.38),M.S(.3,.1,.145)),'#a96d2b',{sp:.2})}
  if(on('camara')){put('box',X(body,M.T(.08,.74,.29),M.S(.16,.11,.07)),'#222222',{sp:.8});put('cyl',X(body,M.T(.08,.74,.36),M.RX(Math.PI/2),M.S(.055,.035,.055)),'#4a4a4a',{sp:.9})}
  if(on('medalla')){put('box',X(body,M.T(0,1.0,.27),M.RX(-.15),M.S(.05,.09,.01)),'#0a6cff');put('cyl',X(body,M.T(0,.9,.3),M.RX(Math.PI/2),M.S(.085,.015,.085)),'#f4b400',{sp:1})}
  if(on('maleta')){const m=X(M.T(.82,.36,.18),M.RY(-.35));
    put('box',X(m,M.S(.27,.36,.13)),'#2f4858',{sp:.4});put('box',X(m,M.T(0,.41,0),M.S(.1,.025,.025)),'#1b1b1b');
    [-1,1].forEach(sd=>put('cyl',X(m,M.T(sd*.08,.38,0),M.S(.018,.04,.018)),'#1b1b1b'));
    const cs=Object.keys(s.countries).slice(0,9),pal=['#ff5a4e','#f4b400','#2a9d6f','#0a6cff','#ffffff','#e3b55f','#8e5cf0','#ff9d93','#7fd1c7'];
    cs.forEach((c,i)=>{const x=(i%3-1)*.165,y=.21-Math.floor(i/3)*.2,h=[...c].reduce((n,ch)=>n+ch.charCodeAt(0),0);
      put('cyl',X(m,M.T(x,y,.131),M.RX(Math.PI/2),M.RY(h),M.S(.065,.008,.065)),pal[h%pal.length],{sp:.3})})}
  /* cabeza: mira hacia el puntero */
  const hd=X(body,M.T(0,1.08,0),M.RY(AV.look[0]*.55*(1-w)+g(Hh.yaw)),M.RX(AV.look[1]*.25*(1-w)+g(Hh.pitch)),M.RZ(sway+g(Hh.roll)),M.T(0,.52,0));
  put('head',X(hd,M.S(.62,.54,.56)),skin,{sp:.3});
  const blink=AV.blink>0?.12:1;
  [-1,1].forEach(sd=>{put('ball',X(hd,M.T(sd*.21,-.02,.53),M.S(.072,.088*blink,.045)),'#141414',{sp:1.2});
    if(blink===1)put('ball',X(hd,M.T(sd*.21-.022,.025,.572),M.S(.02,.02,.012)),'#ffffff',{flat:1});
    put('ball',X(hd,M.T(sd*.34,-.13,.515),M.S(.07,.04,.02)),'#ff9e93',{a:.85});
    put('ball',X(hd,M.T(sd*.6,-.02,0),M.S(.05,.08,.06)),skin)});
  for(let k=-2;k<=2;k++){const x=k*.028;put('ball',X(hd,M.T(x,-.2+x*x*7,.548),M.S(.013,.013,.01)),'#3a2520',{flat:1})}
  /* pelo */
  const st=a.style;
  if(st==='rapado')put('head',X(hd,M.T(0,.3,-.05),M.S(.635,.3,.58)),hair,{sp:.3});
  else put('head',X(hd,M.T(0,.24,-.06),M.S(.655,.4,.6)),hair,{sp:.45});
  if(st==='largo'){put('head',X(hd,M.T(0,-.12,-.12),M.S(.66,.62,.5)),hair,{sp:.45});[-1,1].forEach(sd=>put('soft',X(hd,M.T(sd*.56,-.25,.08),M.S(.12,.4,.22)),hair,{sp:.45}))}
  const hat=open.has(a.hat)?a.hat:'ninguno';
  if(st==='mono'&&hat!=='gorra'&&hat!=='lana')put('ball',X(hd,M.T(0,.56,-.25),M.S(.17,.17,.17)),hair,{sp:.45});
  /* sombreros */
  if(hat==='gorra'){put('head',X(hd,M.T(0,.4,-.02),M.S(.675,.3,.615)),shirt,{sp:.4});put('cyl',X(hd,M.T(0,.15,.6),M.RX(.1),M.S(.42,.025,.3)),shirt,{sp:.4});put('ball',X(hd,M.T(0,.7,-.02),M.S(.05,.03,.05)),shirt)}
  if(hat==='explorador'){put('cyl',X(hd,M.T(0,.4,0),M.S(.95,.03,.88)),'#c9a66b',{sp:.2});put('soft',X(hd,M.T(0,.55,-.02),M.S(.55,.2,.5)),'#c9a66b',{sp:.2});put('cyl',X(hd,M.T(0,.45,-.02),M.S(.56,.045,.51)),'#5a4026')}
  if(hat==='lana'){put('head',X(hd,M.T(0,.42,-.03),M.S(.68,.36,.62)),'#ff5a4e',{sp:.1});put('cyl',X(hd,M.T(0,.2,-.02),M.S(.69,.07,.635)),'#f4f4f4',{sp:.1});put('ball',X(hd,M.T(0,.8,-.05),M.S(.12,.12,.12)),'#f4f4f4',{sp:.1})}
  return out;
}
const dark=()=>{const a=document.documentElement.dataset.theme;return a==='dark'||(a!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)};
function avFrame(){
  const gl=AV.gl,cv=$('#avatar');if(!S||!gl||!cv.width)return;
  const t=performance.now();micTick(t);
  if(!AV.drag){AV.yaw+=AV.vel;AV.vel*=.93;if(Math.abs(AV.vel)<.0005){AV.vel=0;AV.yaw+=((AV.dance?-.15:Math.sin(t/2600)*.35-.2)-AV.yaw)*(AV.dance?.04:.01)}}
  AV.look=AV.look.map((v,i)=>v+(AV.lookT[i]-v)*.12);
  if(AV.blink>0)AV.blink--;else if(Math.random()<.006)AV.blink=7;
  const db=$('#dancebar'),bh=db&&!db.hidden?Math.round((db.offsetHeight+10)*cv.width/cv.clientWidth):0;
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.viewport(0,bh,cv.width,cv.height-bh);
  const asp=cv.width/(cv.height-bh),dist=(asp<.9?9.4:7.4)*(bh?.86:1),eye=[0,1.75,dist];
  gl.uniformMatrix4fv(AV.u.uVP,false,M.mul(M.persp(.52,asp,.1,30),M.look(eye,[.25,1.2,0])));gl.uniform3fv(AV.u.uE,eye);
  const parts=avParts(t);
  parts.sort((a,b)=>(a.a?1:0)-(b.a?1:0));
  for(const q of parts){const m=AV.meshes[q.m];
    gl.bindBuffer(gl.ARRAY_BUFFER,m.p);gl.enableVertexAttribArray(AV.ap);gl.vertexAttribPointer(AV.ap,3,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,m.n);gl.enableVertexAttribArray(AV.an);gl.vertexAttribPointer(AV.an,3,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.i);
    gl.uniformMatrix4fv(AV.u.uM,false,q.mat);gl.uniformMatrix3fv(AV.u.uN,false,M.nmat(q.mat));
    gl.uniform3fv(AV.u.uC,hex(q.col));gl.uniform1f(AV.u.uA,q.a??1);gl.uniform1f(AV.u.uSp,q.sp??.25);gl.uniform1f(AV.u.uFlat,q.flat?1:0);
    if(q.a){gl.enable(gl.BLEND);gl.depthMask(false)}else{gl.disable(gl.BLEND);gl.depthMask(true)}
    gl.drawElements(gl.TRIANGLES,m.c,gl.UNSIGNED_SHORT,0)}
  gl.depthMask(true);
}
function avCard(){
  const s=stats(S.me),open=accOpen(s),n=AV_ACC.length;
  $('#avinfo').innerHTML=`<b>${esc(U(S.me).name.split(' ')[0])}</b> · ${esc(level(s.pts).name)}<br><small>${open.length}/${n} accesorios</small>`;
}
function avModal(){
  const a=avOf(S.me),s=stats(S.me),open=new Set(accOpen(s));
  const sw=(k,list)=>`<div class="sw" data-k="${k}">${list.map((c,i)=>`<button type="button" data-i="${i}" style="background:${c}" aria-label="Color ${i+1}" aria-pressed="${a[k]===i}"></button>`).join('')}</div>`;
  const hats=[['ninguno','Sin sombrero',true],...AV_ACC.filter(x=>x.kind==='hat').map(x=>[x.id,x.name,open.has(x.id),x.txt])];
  modal(head('Tu viajero')+`<div class="mb"><form id="fAv">
  <label>Piel${sw('skin',AV_SKIN)}</label><label>Color de pelo${sw('hair',AV_HAIR)}</label>
  <label>Peinado<select name="style">${AV_STYLES.map(([v,l])=>`<option value="${v}"${a.style===v?' selected':''}>${l}</option>`).join('')}</select></label>
  <label>Polo${sw('shirt',AV_SHIRT)}</label><label>Pantalón${sw('pants',AV_PANTS)}</label>
  <label>Sombrero<div class="hats">${hats.map(([v,l,ok,txt])=>`<button type="button" data-hat="${v}" ${ok?'':'disabled'} aria-pressed="${(open.has(a.hat)?a.hat:'ninguno')===v}">${ok?'':ico('lock','style="width:14px;height:14px"')} ${esc(l)}${ok?'':`<small>${esc(txt)}</small>`}</button>`).join('')}</div></label>
  <label>Accesorios<div class="checks">${AV_ACC.filter(x=>x.kind==='acc').map(x=>open.has(x.id)?`<label><input type="checkbox" data-acc="${x.id}"${a.off[x.id]?'':' checked'}> ${esc(x.name)}</label>`:`<label style="color:var(--mut)">${ico('lock','style="width:16px;height:16px"')} ${esc(x.name)} · ${esc(x.txt)}</label>`).join('')}</div></label>
  <button class="btn pri" data-a="close">Listo</button></form></div>`);
  const f=$('#fAv'),upd=()=>{save();avCard();avFrame()};
  f.querySelectorAll('.sw').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;a[g.dataset.k]=+b.dataset.i;g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));upd()});
  f.style_=f.querySelector('[name=style]');f.style_.onchange=()=>{a.style=f.style_.value;upd()};
  f.querySelector('.hats').onclick=e=>{const b=e.target.closest('[data-hat]');if(!b||b.disabled)return;a.hat=b.dataset.hat;f.querySelectorAll('[data-hat]').forEach(x=>x.setAttribute('aria-pressed',x===b));upd()};
  f.querySelectorAll('[data-acc]').forEach(c=>c.onchange=()=>{a.off[c.dataset.acc]=!c.checked;upd()});
  f.onsubmit=e=>e.preventDefault();
}

/* ---------- vistas ---------- */
function postHTML(p){
  const pl=S.places.find(x=>x.id===p.place),t=T(p.trip),liked=p.likes.includes(S.me);
  return `<article class="post"><div class="ph"><button data-a="user" data-id="${p.author}">${av(p.author)}</button><div class="who"><button data-a="user" data-id="${p.author}"><b>${esc(U(p.author).handle)}</b></button><button data-a="${pl?'mapplace':'trip'}" data-id="${pl?pl.id:t.id}"><small>${pl?esc(pl.name+', '+pl.country):esc(t.title)}</small></button></div></div>
  ${p.photos.length?`<div class="media" data-dbl="${p.id}"><div class="slides">${p.photos.map((s,i)=>`<img src="${src(s)}" alt="Foto ${i+1} de ${esc(p.title)}" loading="lazy">`).join('')}</div>${p.photos.length>1?`<div class="dots">${p.photos.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:''}<div class="heart">${ico('heart')}</div></div>`:''}
  <div class="acts"><button class="${liked?'liked':''}" data-a="like" data-id="${p.id}" aria-label="Me gusta" aria-pressed="${liked}">${ico('heart')}</button><button data-a="post" data-id="${p.id}" aria-label="Comentar">${ico('cmt')}</button>${pl?`<button data-a="mapplace" data-id="${pl.id}" aria-label="Ver en el mapa">${ico('pin')}</button>`:''}${p.rating?`<span class="stars" aria-label="${p.rating} de 5">${'★'.repeat(p.rating)}</span>`:''}</div>
  <div class="cap">${p.likes.length?`<b>${p.likes.length} me gusta</b>`:''}<p><b>${esc(U(p.author).handle)}</b> <span class="t">${esc(p.title)}</span><br>${esc(p.text)}</p></div>
  <div class="cmts">${p.comments.length>2?`<button class="mutb" data-a="post" data-id="${p.id}">Ver los ${p.comments.length} comentarios</button>`:''}${p.comments.slice(-2).map(c=>`<p><b>${esc(U(c.u).handle)}</b> ${esc(c.t)}</p>`).join('')}</div>
  <time>${ago(p.date)} · <button class="mutb" style="font-size:12px" data-a="trip" data-id="${t.id}">${esc(t.title)}</button></time>
  <form class="cform" data-c="${p.id}"><input name="t" placeholder="Agrega un comentario…" aria-label="Comentario" autocomplete="off"><button>Publicar</button></form></article>`;
}
function storyRow(trips,addBtn){
  return `<div class="stories">${addBtn?`<button class="story" data-a="newTrip"><span class="ring seen"><div>${ico('plus')}</div></span><span>Nuevo viaje</span></button>`:''}${trips.map(t=>`<button class="story" data-a="trip" data-id="${t.id}"><span class="ring${isMember(t)?'':' seen'}"><img src="${src(t.cover||'scene:mont:1')}" alt=""></span><span>${esc(t.title)}</span></button>`).join('')}</div>`;
}
function vHome(){
  const s=stats(S.me),bs=badges(s).sort((a,b)=>b.done-a.done||(b.cur/b.goal)-(a.cur/a.goal));
  const cs=Object.entries(s.countries).sort((a,b)=>b[1]-a[1]);
  return `<div class="homewide"><div class="sec"><h2>Mis países · ${cs.length}</h2><button class="link" data-a="go" data-v="profile">Ver mi mundo</button></div>
  ${cs.length?`<div class="cchips">${cs.map(([c,n])=>{const p=s.places.find(x=>x.country===c);return `<button class="cchip" data-a="country" data-id="${esc(c)}"><span class="cdot"></span><span><b>${esc(c)}</b><small>${esc(contOf(p))} · ${n} lugar${n>1?'es':''}</small></span></button>`}).join('')}<button class="cchip add" data-a="newTrip"><span class="cdot"></span><span><b>Próximo destino</b><small>Crea un viaje</small></span></button></div>`:(realAccount?'<div class="empty">Aún no hay lugares en tu mapa.</div>':'<div class="empty">Aún no registras países. Crea un viaje y agrega tu primer lugar.</div>')}
  <div class="sec"><h2>Logros · ${bs.filter(b=>b.done).length}/${bs.length}</h2></div>
  <div class="badges bgrid">${bs.map(b=>`<div class="badge${b.done?'':' lock'}"><div class="md">${ico(b.done?b.icon:'lock')}</div><b>${esc(b.name)}</b><small>${esc(b.desc)}</small>${b.done?'':`<div class="bar"><i style="width:${Math.round(b.cur/b.goal*100)}%"></i></div><small>${b.cur.toLocaleString('es')}/${b.goal.toLocaleString('es')}</small>`}</div>`).join('')}</div></div>`;
}
const privacyLabel=t=>t.privacy==='publico'?'Público':'Privado';
function tripCard(t){
  const count=S.places.filter(p=>p.trip===t.id).length;
  const detail=realAccount?[t.destination,privacyLabel(t)].filter(Boolean).map(esc).join(' · '):`${count} lugar${count===1?'':'es'}`;
  return `<button class="trip-row" data-a="trip" data-id="${t.id}"><img src="${src(t.cover||'scene:mont:1')}" alt=""><span><b>${esc(t.title)}</b><br><small>${fmt(t.start)} · ${detail}</small></span><span class="avs">${t.members.map(m=>av(m)).join('')}</span></button>`;
}
function vTrips(){
  const mine=S.trips.filter(isMember),others=S.trips.filter(t=>!isMember(t)&&canSee(t));
  const empty=realAccount?'Aún no tienes viajes.':'Crea tu primer viaje para empezar a llenar tu mapa.';
  const otherTrips=realAccount?'':`<div class="sec"><h2>De tus conexiones y públicos</h2></div>${others.map(tripCard).join('')||'<p style="color:var(--mut)">Nada por aquí. Conecta con más viajeros.</p>'}`;
  return `<div class="col"><div class="hello"><h1>Viajes</h1><button class="btn pri" data-a="newTrip">Nuevo viaje</button></div>
  <div class="sec"><h2>Mis viajes</h2></div>${mine.map(tripCard).join('')||`<div class="empty">${empty}</div>`}
  ${otherTrips}</div>`;
}
const socialKind=()=>ui.view==='feed'?'feed':ui.view==='escape'?'saved':null;
const publicTrip=id=>[...S.social.feed.trips,...S.social.saved.trips].find(t=>t.id===id);
async function fetchSocial(kind, reset=false){
  const state=S;
  if(reset)state.social[kind]={trips:[],next:0,loading:false,error:false};
  const page=state.social[kind];
  if(page.loading||page.next===null)return;
  page.loading=true;
  page.error=false;
  if(socialKind()===kind)render();
  try {
    const result=await account.loadSocial(kind,page.next);
    const known=new Set(page.trips.map(t=>t.id));
    page.trips.push(...result.trips.filter(t=>!known.has(t.id)));
    page.next=result.next;
  } catch {
    page.error=true;
  } finally {
    page.loading=false;
    if(S===state&&state.social[kind]===page&&socialKind()===kind)render();
  }
}
function socialCards(kind){
  const page=S.social[kind];
  const cards=page.trips.map(t=>{
    const pending=S.socialPending.has(t.id)?'disabled':'';
    return `<article class="public-trip post">
      <div class="ph"><span class="av" aria-hidden="true">${esc(t.authorHandle?.[0]?.toUpperCase())}</span>
        <div class="who"><b>@${esc(t.authorHandle)}</b><small>${fmt(t.start)}</small></div></div>
      <img class="public-cover" src="${src(t.cover)}" alt="" loading="lazy">
      <div class="public-body"><h2>${esc(t.title)}</h2>
        ${t.destination?`<div class="public-destination">${ico('pin')} ${esc(t.destination)}</div>`:''}
        ${t.desc?`<p class="public-description">${esc(t.desc)}</p>`:''}
        <div class="public-actions">
          <button class="btn${t.liked?' reacted':''}" data-a="tripLike" data-id="${t.id}" aria-pressed="${t.liked}" ${pending}>${ico('heart')} Me gusta <span>${t.likes}</span></button>
          <button class="btn" data-a="tripComments" data-id="${t.id}">${ico('cmt')} Comentar <span>${t.comments}</span></button>
          <button class="btn${t.saved?' saved':''}" data-a="tripBookmark" data-id="${t.id}" aria-pressed="${t.saved}" ${pending}>${ico('bookmark')} ${t.saved?'Guardado':'Guardar'}</button>
          ${kind==='saved'?`<button class="btn pri" data-a="planSavedTrip" data-id="${t.id}">Planear viaje</button>`:''}
        </div>
      </div>
    </article>`;
  }).join('');
  const empty=kind==='feed'
    ?'Cuando alguien publique un viaje, aparecerá aquí.'
    :'Guarda viajes de Explorar para tener ideas a mano.';
  const status=page.loading?'<div class="empty" role="status">Cargando viajes…</div>'
    :page.error?'<div class="empty">No pudimos cargar los viajes. <button class="link" data-a="moreSocial">Reintentar</button></div>'
    :page.next!==null?'<button class="btn social-more" data-a="moreSocial">Cargar más</button>'
    :cards?'':`<div class="empty">${empty}</div>`;
  return cards+status;
}
function vFeed(){
  return `<div class="col"><div class="hello"><h1>Explorar</h1><button class="btn pri" data-a="newTrip">Nuevo viaje</button></div>${socialCards('feed')}</div>`;
}
function vEscape(){
  const today=todayDate();
  const planned=S.trips.filter(t=>(t.end||t.start)>=today&&!t.location?.visited).sort((a,b)=>a.start.localeCompare(b.start));
  return `<div class="col"><div class="hello"><h1>Próxima escapada</h1><button class="btn pri" data-a="planTrip">Planear viaje</button></div>
    <div class="sec"><h2>Viajes planeados</h2></div>${planned.map(tripCard).join('')||'<div class="empty">Tus viajes con fechas próximas aparecen aquí.</div>'}
    <div class="sec"><h2>Ideas guardadas</h2><button class="link" data-a="go" data-v="feed">Explorar viajes</button></div>
    ${socialCards('saved')}</div>`;
}
function updateSocial(id,status){
  for(const page of Object.values(S.social)){
    if(!status){
      page.trips=page.trips.filter(t=>t.id!==id);
      continue;
    }
    for(const trip of page.trips)if(trip.id===id)Object.assign(trip,status);
    if(page===S.social.saved&&!status.saved&&page.trips.some(t=>t.id===id)){
      page.trips=page.trips.filter(t=>t.id!==id);
      if(page.next!==null)page.next--;
    }
  }
  if(socialKind())render();
}
async function reactToTrip(id,kind){
  const state=S,trip=publicTrip(id);
  if(!trip||state.socialPending.has(id))return;
  state.socialPending.add(id);
  render();
  try {
    const active=kind==='like'?!trip.liked:!trip.saved;
    const status=await account.setTripReaction(kind,id,state.me,active);
    if(S!==state)return;
    updateSocial(id,status);
    if(!status)toast('Este viaje ya no está disponible.');
    else if(kind==='bookmark'&&status.saved)toast('Guardado en Próxima escapada.');
  } catch {
    if(S===state)toast('No pudimos guardar el cambio. Vuelve a intentarlo.');
  } finally {
    state.socialPending.delete(id);
    if(S===state&&socialKind())render();
  }
}
function grid(posts){return posts.length?`<div class="grid">${posts.map(p=>`<button data-a="post" data-id="${p.id}" aria-label="${esc(p.title)}">${p.photos.length?`<img src="${src(p.photos[0])}" alt="" loading="lazy">`:`<span style="display:grid;place-items:center;height:100%;padding:10px;font-weight:600;font-size:14px">${esc(p.title)}</span>`}${p.photos.length>1?`<span class="multi">${ico('multi','style="width:20px;height:20px"')}</span>`:''}</button>`).join('')}</div>`:'<div class="empty">Aún no hay publicaciones.</div>'}
/* ---------- perfil: mi mundo por continente > país > lugar ---------- */
const CONT_VB={'Sudamérica':[94,75,57,74],'Norteamérica':[8,4,124,84],'Europa':[150,14,80,47],'Asia':[200,8,160,96],'África':[156,49,84,79],'Oceanía':[284,85,76,55]};
const CONT_TOTAL={'Sudamérica':12,'Norteamérica':23,'Europa':44,'Asia':48,'África':54,'Oceanía':14};
function guessCont(lat,lng){if(lng<-30)return lat>=12.5?'Norteamérica':'Sudamérica';if(lat>35&&lng<45)return'Europa';if(lng<52&&lat<37&&!(lng>34&&lat>12))return'África';if(lng>112&&lat<-9)return'Oceanía';return'Asia'}
const contOf=p=>geo.country(p.country)?.continent||C[p.country]?.[1]||guessCont(p.lat,p.lng);
function miniMap(vb,vis,pins,fit='slice'){
  const [x,y,w,h]=vb,r=w/42;
  const paths=geo.getShapes()
    .filter(({bounds:[left,top,right,bottom]})=>right>=x&&left<=x+w&&bottom>=y&&top<=y+h)
    .map(({country,path})=>`<path class="d${vis[country.name]?' v':''}" fill-rule="evenodd" d="${path}"/>`).join('');
  return `<svg class="mini" viewBox="${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" preserveAspectRatio="xMidYMid ${fit}" aria-hidden="true">${paths}${pins.map(p=>`<circle class="mp" cx="${X(p.lng).toFixed(1)}" cy="${Y(p.lat).toFixed(1)}" r="${r.toFixed(2)}" stroke-width="${(r*.45).toFixed(2)}"/>`).join('')}</svg>`;
}
function countryVB(name,pl){
  const xs=pl.map(p=>X(p.lng)),ys=pl.map(p=>Y(p.lat)),b=geo.getShapes().find(({country})=>country.name===name)?.bounds;
  if(b){xs.push(b[0],b[2]);ys.push(b[1],b[3])}
  const cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
  const w=Math.max((Math.max(...xs)-Math.min(...xs))*1.35,(Math.max(...ys)-Math.min(...ys))*1.35/.75,14),h=w*.75;
  return[cx-w/2,cy-h/2,w,h];
}
function worldOf(id){
  const me=id===S.me,pl=stats(id).places.filter(p=>me||canSee(T(p.trip)));
  const W={};pl.forEach(p=>{const c=contOf(p);((W[c]??={})[p.country]??=[]).push(p)});
  return{pl,W};
}
function vProfile(){
  const id=ui.user||S.me,me=id===S.me,u=U(id),s=stats(id),lv=level(s.pts),l=linked(id,S.me);
  const nposts=S.posts.filter(p=>p.author===id&&canSee(T(p.trip))).length,nl=S.links.filter(x=>x.a===id||x.b===id).length;
  const {pl,W}=worldOf(id),vis={};pl.forEach(p=>vis[p.country]=1);
  const visited=CONTS.filter(c=>W[c]);
  if(!ui.cont||!CONTS.includes(ui.cont))ui.cont=visited[0]||'Sudamérica';
  const nc=Object.keys(vis).length;
  const extraStats=realAccount
    ? `<span><b>${s.trips.length}</b> viajes</span>`
    : `<span><b>${nposts}</b> publicaciones</span><button data-a="conns" data-id="${id}"><b>${nl}</b> conexiones</button>`;
  const hdr=`<div class="prof">${av(id,'bigav')}<div><div class="row"><h1>${esc(u.handle)}</h1>${me?'<button class="btn" data-a="editProfile">Editar perfil</button>':l?`<span class="btn" style="cursor:default">${esc(l.type)}</span>`:`<button class="btn pri" data-a="connect" data-id="${id}">Conectar</button>`}</div>
  <div class="pstats"><span><b>${nc}</b> países</span><span><b>${visited.length}</b> continente${visited.length===1?'':'s'}</span><span><b>${pl.length}</b> lugares</span>${extraStats}</div>
  <b>${esc(u.name)}</b> <span class="lvl" style="margin-inline-start:6px;padding:2px 10px;font-size:12px"><i></i>${esc(lv.name)}</span><div style="color:var(--mut);margin-top:4px">${esc(u.bio||'')}</div>
  ${realAccount?'<button class="link" data-a="signOut" style="margin-top:12px">Cerrar sesión</button>':me?'<div class="row" style="margin-top:12px;display:none" id="mobacct"></div>':''}</div></div>`;
  const tiles=CONTS.map(c=>{const cs=W[c]?Object.keys(W[c]):[],np=cs.reduce((n,k)=>n+W[c][k].length,0),pct=Math.round(cs.length/CONT_TOTAL[c]*100);
    return `<button class="ctile${cs.length?' on':''}${ui.cont===c?' sel':''}" data-a="cont" data-id="${c}" aria-pressed="${ui.cont===c}">${miniMap(CONT_VB[c],vis,[],'meet')}<span class="ct"><b>${c}</b><span>${cs.length?`${cs.length}/${CONT_TOTAL[c]} países · ${np} lugar${np===1?'':'es'}`:'Por descubrir'}</span><span class="bar"><i style="width:${Math.max(cs.length?3:0,pct)}%"></i></span></span></button>`}).join('');
  const c=ui.cont,cw=W[c]||{};
  const countries=Object.entries(cw).sort((a,b)=>b[1].length-a[1].length);
  const placeRow=p=>{
    const t=T(p.trip),ps=S.posts.filter(x=>x.place===p.id&&canSee(T(x.trip))),ph=ps.flatMap(x=>x.photos.map(s=>[x.id,s])),k='p:'+p.id;
    return `<details class="prow" data-k="${k}"${ui.open.has(k)?' open':''}><summary><span class="pdot">${ico('pin','style="width:18px;height:18px"')}</span><span class="pinfo"><b>${esc(p.name)}</b><small>${fmt(p.date)}${p.cat?' · '+esc(p.cat):''} · ${esc(t.title)}</small></span><span class="pc">${ps.length?`${ps.length} ${ico('cmt','style="width:16px;height:16px"')}`:''}<span class="chev"></span></span></summary>
    <div class="pbody">${ph.length?`<div class="thumbs">${ph.map(([pid,s])=>`<img src="${src(s)}" alt="Foto en ${esc(p.name)}" data-a="post" data-id="${pid}">`).join('')}</div>`:''}
    ${ps.length?`<ul class="plposts">${ps.map(x=>`<li><button data-a="post" data-id="${x.id}"><b>${esc(x.title)}</b> <small>por ${esc(U(x.author).handle)}${x.rating?` · <span style="color:var(--coral)">${'★'.repeat(x.rating)}</span>`:''}</small></button></li>`).join('')}</ul>`:'<p class="mutp">Todavía nadie escribió sobre este lugar.</p>'}
    <div class="row"><button class="btn" data-a="mapplace" data-id="${p.id}">${ico('pin','style="width:16px;height:16px;vertical-align:-3px"')} Ver en el mapa</button><button class="btn" data-a="trip" data-id="${t.id}">Ver viaje</button>${me&&isMember(t)?`<button class="btn" data-a="create" data-id="${t.id}">Escribir sobre ${esc(p.name)}</button>`:''}</div></div></details>`};
  const panel=countries.length?`<div class="crumb"><b>${c}</b><span>${countries.length} país${countries.length===1?'':'es'} · ${countries.reduce((n,[,a])=>n+a.length,0)} lugares</span></div>
    ${countries.map(([name,ps])=>{const k='c:'+name,sorted=[...ps].sort((a,b)=>(a.date||'').localeCompare(b.date||'')),trips=new Set(ps.map(p=>p.trip)).size;
      return `<details class="country" data-k="${k}"${ui.open.has(k)||countries.length===1?' open':''}><summary><span class="cmini">${miniMap(countryVB(name,ps),{[name]:1},ps)}</span><span class="pinfo"><h3>${esc(name)}</h3><small>${ps.length} lugar${ps.length===1?'':'es'} · ${trips} viaje${trips===1?'':'s'} · desde ${fmt(sorted[0].date)}</small><span class="chips">${sorted.slice(0,4).map(p=>`<span>${esc(p.name)}</span>`).join('')}${sorted.length>4?`<span>+${sorted.length-4}</span>`:''}</span></span><span class="chev"></span></summary>
      <div class="plist">${sorted.map(placeRow).join('')}</div></details>`}).join('')}`
    :`<div class="empty">${realAccount?`Aún no hay lugares registrados en ${c}.`:me?`Aún no has viajado por ${c}. Cada país que registres aquí se pintará en tu mapa.<br><button class="btn pri" data-a="newTrip" style="margin-top:12px">Planear un viaje</button>`:`${esc(U(id).name.split(' ')[0])} aún no tiene lugares en ${c}.`}</div>`;
  return `<div class="wide">${hdr}<div class="sec"><h2>${me?'Mi mundo':'Su mundo'}</h2><span class="mutp">${pl.length} lugares en ${nc} país${nc===1?'':'es'}</span></div>
  <div class="cgrid">${tiles}</div><div class="cpanel">${panel}</div></div>`;
}
function vTrip(){
  const t=T(ui.trip);if(!t||!canSee(t)){ui.view='trips';return vTrips()}
  if (realAccount) {
    const dates=[fmt(t.start),fmt(t.end)].filter(Boolean).join(' – ');
    return `<div class="wide"><div class="prof">
      <span class="av bigav trip"><img src="${src(t.cover)}" alt=""></span><div>
        <div class="row"><h1>${esc(t.title)}</h1><button class="btn" data-a="editTrip">Editar</button></div>
        <p class="account-message">${dates} · ${privacyLabel(t)}</p>
        ${t.destination?`<p>${ico('pin')} ${esc(t.destination)}${t.location?` <small class="account-message">· ${esc(t.location.country)}</small>`:''}</p>`:''}
        ${t.desc?`<p class="public-description">${esc(t.desc)}</p>`:''}
        <div class="row">
          ${t.location?.visited?`<button class="link" data-a="mapplace" data-id="${t.id}">Ver en mi mapa</button>`
            :t.location?`<button class="btn pri" data-a="visitTrip" data-id="${t.id}">Marcar como visitado</button>`
            :`<button class="btn" data-a="editTrip">${t.destination?'Ubicar destino':'Añadir destino'}</button>`}
          ${t.privacy==='publico'?'<button class="link" data-a="go" data-v="feed">Ver feed</button>':''}
        </div>
      </div>
    </div></div>`;
  }
  const m=isMember(t),pl=S.places.filter(p=>p.trip===t.id).sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const posts=S.posts.filter(p=>p.trip===t.id).sort((a,b)=>b.date.localeCompare(a.date));
  const nc=new Set(pl.map(p=>p.country)).size,priv={publico:'Público',amigos:'Solo conexiones',privado:'Privado'}[t.privacy];
  return `<div class="wide"><div class="prof"><span class="av bigav trip"><img src="${src(t.cover||'scene:mont:1')}" alt=""></span><div>
  <div class="row"><h1>${esc(t.title)}</h1>${m?'<button class="btn" data-a="editTrip">Editar</button>':''}</div>
  <div class="pstats"><span><b>${pl.length}</b> paradas</span><span><b>${posts.length}</b> publicaciones</span><span><b>${nc}</b> país${nc===1?'':'es'}</span></div>
  <div style="color:var(--mut)">${fmt(t.start)} – ${fmt(t.end)} · ${priv}</div>${t.desc?`<div style="margin-top:4px">${esc(t.desc)}</div>`:''}
  <div class="row" style="margin-top:10px">${t.members.map(id=>`<button class="row" style="gap:6px" data-a="user" data-id="${id}">${av(id)}<small>${esc(U(id).handle)}</small></button>`).join('')}</div>
  ${m?`<div class="row" style="margin-top:14px"><button class="btn coral" data-a="newPlace">Agregar lugar</button><button class="btn pri" data-a="create" data-id="${t.id}">Publicar</button></div>`:''}</div></div>
  <div class="ptabs"><button class="${ui.tab==='grid'?'on':''}" data-a="tab" data-id="grid">${ico('grid','style="width:14px;height:14px"')}PUBLICACIONES</button><button class="${ui.tab==='route'?'on':''}" data-a="tab" data-id="route">${ico('route','style="width:14px;height:14px"')}RUTA</button></div>
  ${ui.tab==='grid'?grid(posts):pl.length?`<ol class="route">${pl.map((p,i)=>`<li><span class="n">${i+1}</span><div><b>${esc(p.name)}</b> <small>· ${esc(p.country)}</small><br><small>${fmt(p.date)} · ${esc(p.cat||'')} · ${posts.filter(x=>x.place===p.id).length} publicaciones</small></div><div class="row"><button class="link" data-a="mapplace" data-id="${p.id}">Mapa</button>${m?`<button class="link" style="color:var(--coral)" data-a="delplace" data-id="${p.id}">Quitar</button>`:''}</div></li>`).join('')}</ol>`:'<div class="empty" style="margin-top:12px">Este viaje aún no tiene lugares. Agrega el primero y se pintará en tu mapa.</div>'}</div>`;
}
function go(v,extra={}){
  if(v!=='home'&&(AV.dance||MIC.on||MIC.pending||!MUS.el.paused))danceStop();
  if(v!=='home'&&ui.pick){ui.tripPick=null;setPick(false)}
  Object.assign(ui,{view:v},extra);
  if(v!=='trip')ui.tab='grid';
  if(v==='profile'){if(!('user' in extra))ui.user=S.me;ui.cont=null;ui.open.clear()}
  const kind=socialKind();
  if(realAccount&&kind)void fetchSocial(kind,true);
  else render();
  window.scrollTo(0,0);
}
function render(){
  if (!realAccount) $('#who').innerHTML=S.users.map(u=>`<option value="${u.id}"${u.id===S.me?' selected':''}>${esc(u.name)}</option>`).join('');
  document.querySelectorAll('[data-a=go]').forEach(button=>{
    const current=button.dataset.v===ui.view||(ui.view==='trip'&&button.dataset.v==='trips');
    button.classList.toggle('on',current);
    if(current)button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  });
  const home=ui.view==='home';$('#mapblock').classList.toggle('on',home);
  if(home){progress();placeCard();drawMap();avCard();avLoop()}
  $('#content').innerHTML={home:vHome,trips:vTrips,trip:vTrip,profile:vProfile,feed:vFeed,escape:vEscape}[ui.view]();
  const ma=$('#mobacct');if(ma&&innerWidth<=760){ma.style.display='flex';ma.innerHTML=`<label style="font-size:13px;color:var(--mut);width:100%">Cambiar de cuenta (demo)<select id="who2">${S.users.map(u=>`<option value="${u.id}"${u.id===S.me?' selected':''}>${esc(u.name)}</option>`).join('')}</select></label>`}
}

/* ---------- modales ---------- */
function modal(html,big){const m=$('#modal');m.className='modal'+(big?' big':'');m.innerHTML=html;$('#ov').classList.add('on');m.querySelector('input,select,textarea')?.focus()}
const close=()=>{$('#ov').classList.remove('on');if(AV.party){AV.party=0;setTimeout(()=>{avPlay('spin');avSay('¡Otro sello en el pasaporte!')},250)}};
const head=t=>`<div class="mh"><h2>${t}</h2><button class="link" data-a="close">Cerrar</button></div>`;
function tripComments(id){
  const trip=publicTrip(id);
  if(!trip)return;
  const state=S;
  modal(head('Comentarios')+`<div class="mb"><b>${esc(trip.title)}</b>
    <div id="trip-comments" class="trip-comments" aria-live="polite"></div>
    <form id="trip-comment-form" class="cform"><input name="body" maxlength="500" required
      aria-label="Comentario" placeholder="Escribe un comentario…" autocomplete="off"><button type="submit">Publicar</button></form>
  </div>`);
  const list=$('#trip-comments'),form=$('#trip-comment-form');
  const active=()=>S===state&&list.isConnected&&$('#ov').classList.contains('on');
  let comments=[],next=0,locked=false,retryComment;
  async function load(reset=false){
    if(reset){comments=[];next=0}
    if(!comments.length)list.innerHTML='<p class="account-message">Cargando comentarios…</p>';
    try {
      const page=await account.loadComments(id,next);
      if(!active())return;
      const known=new Set(comments.map(comment=>comment.id));
      comments.push(...page.comments.filter(comment=>!known.has(comment.id)));
      next=page.next;
      list.innerHTML=comments.map(comment=>`<div class="trip-comment">
        <div><b>@${esc(comment.author_handle)}</b><p>${esc(comment.body)}</p></div>
        ${comment.user_id===state.me||isMember(trip)?`<button class="link" type="button" data-remove="${comment.id}">Quitar</button>`:''}
      </div>`).join('')||'<p class="account-message">Sé el primero en comentar.</p>';
      if(next!==null)list.insertAdjacentHTML('beforeend','<button class="link" type="button" data-more>Ver anteriores</button>');
    } catch {
      if(active())list.insertAdjacentHTML('beforeend','<p class="account-message">No se pudieron cargar los comentarios. <button class="link" type="button" data-more>Reintentar</button></p>');
    }
  }
  async function mutate(request){
    await request();
    if(S!==state)return;
    const status=(await account.reactions([id]))[0];
    if(S!==state)return;
    updateSocial(id,status);
    if(!active())return;
    if(!status){close();toast('Este viaje ya no está disponible.');return}
    await load(true);
  }
  list.onclick=async event=>{
    const button=event.target.closest('button');
    if(!button||locked)return;
    locked=true;
    button.disabled=true;
    try {
      if(button.dataset.remove)await mutate(()=>account.deleteComment(button.dataset.remove));
      else {
        if(button.hasAttribute('data-more'))button.remove();
        await load();
      }
    } catch {
      if(active())toast('No se pudo quitar el comentario. Vuelve a intentarlo.');
    } finally {
      locked=false;
      button.disabled=false;
    }
  };
  form.onsubmit=async event=>{
    event.preventDefault();
    const input=form.elements.body,button=form.querySelector('button'),body=input.value.trim();
    if(!body||locked)return;
    if(retryComment?.body!==body)retryComment={body,id:crypto.randomUUID()};
    locked=true;
    input.readOnly=true;
    button.disabled=true;
    try {
      await mutate(async()=>{
        await account.addComment(id,state.me,retryComment.id,body);
        input.value='';
        retryComment=null;
      });
    } catch {
      if(active())toast('No se pudo actualizar la conversación. Vuelve a intentarlo.');
    } finally {
      locked=false;
      input.readOnly=false;
      button.disabled=false;
      if(active())input.focus();
    }
  };
  void load();
}
function detail(id){
  const p=S.posts.find(x=>x.id===id);if(!p)return;const pl=S.places.find(x=>x.id===p.place),liked=p.likes.includes(S.me);
  modal(`<div class="detail">${p.photos.length?`<div class="media" data-dbl="${p.id}"><div class="slides">${p.photos.map(s=>`<img src="${src(s)}" alt="">`).join('')}</div>${p.photos.length>1?`<div class="dots">${p.photos.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:''}<div class="heart">${ico('heart')}</div></div>`:`<div style="display:grid;place-items:center;padding:40px;background:var(--soft);font-weight:700;font-size:20px;text-align:center">${esc(p.title)}</div>`}
  <div class="side2"><div class="ph" style="justify-content:space-between"><div class="row">${av(p.author)}<div class="who"><b>${esc(U(p.author).handle)}</b><small>${pl?esc(pl.name+', '+pl.country):esc(T(p.trip).title)}</small></div></div><button class="link" data-a="close">Cerrar</button></div>
  <div class="cap" style="flex:1"><p><b>${esc(p.title)}</b>${p.rating?` <span style="color:var(--coral)">${'★'.repeat(p.rating)}</span>`:''}<br>${esc(p.text)}</p>
  <div class="cmts" style="padding:8px 0">${p.comments.map(c=>`<p><b>${esc(U(c.u).handle)}</b> ${esc(c.t)}</p>`).join('')||'<p style="color:var(--mut)">Sé el primero en comentar.</p>'}</div></div>
  <div class="acts"><button class="${liked?'liked':''}" data-a="like" data-id="${p.id}" data-in="1" aria-label="Me gusta">${ico('heart')}</button>${pl?`<button data-a="mapplace" data-id="${pl.id}" aria-label="Ver en el mapa">${ico('pin')}</button>`:''}${p.author===S.me?`<span class="stars" style="letter-spacing:0"><button class="link" data-a="editpost" data-id="${p.id}">Editar</button> · <button class="link" style="color:var(--coral)" data-a="delpost" data-id="${p.id}">Borrar</button></span>`:''}</div>
  <div class="cap">${p.likes.length?`<b>${p.likes.length} me gusta</b>`:''}</div><time>${fmt(p.date)}</time>
  <form class="cform" data-c="${p.id}" data-in="1"><input name="t" placeholder="Agrega un comentario…" aria-label="Comentario" autocomplete="off"><button>Publicar</button></form></div></div>`,true);
}
const destinations=new Map(geo.countries.map(country=>[
  country.code,geo.cities(country.code).map(([name,lat,lng])=>({name,lat,lng,country})),
]));
for(const [name,label,lat,lng] of GAZ){
  const country=geo.country(label),list=destinations.get(country?.code);
  if(list&&!list.some(place=>geo.normalize(place.name)===geo.normalize(name)))list.push({name,lat,lng,country});
}
for(const list of destinations.values())list.sort((a,b)=>a.name.localeCompare(b.name,'es'));
function knownPlace(name,code){
  const normalized=geo.normalize(name);
  return destinations.get(code)?.find(place=>geo.normalize(place.name)===normalized);
}
function inferPlace(name){
  const matches=[...destinations.keys()].map(code=>knownPlace(name,code)).filter(Boolean);
  return matches.length===1?matches[0]:null;
}
const fromCatalog=({country,lat,lng})=>({country:country.name,lat,lng,source:'catalog'});
function suggestedPlace(lat,lng,code){
  let nearest,distance=35;
  for(const place of destinations.get(code)??[]){
    const km=hav({lat,lng},place);
    if(km<distance){nearest=place;distance=km}
  }
  return nearest;
}
function locationFields(trip){
  return `<fieldset class="trip-location"><legend>Destino</legend>
    <label><span id="trip-country-label">País</span><select name="country" aria-labelledby="trip-country-label"><option value="">Selecciona un país</option>
      ${geo.countries.filter(country=>country.code!=='AQ').map(({code,name})=>
        `<option value="${esc(code)}"${trip.country===code?' selected':''}>${esc(name)}</option>`,
      ).join('')}
    </select></label>
    <label>Ciudad o lugar<input name="destination" maxlength="120" list="trip-destinations"
      value="${esc(trip.destination)}" autocomplete="off"></label>
    <datalist id="trip-destinations"></datalist>
    <div class="row">
      <button class="btn" type="button" id="trip-gps">${ico('pin')} Usar mi ubicación</button>
      ${mapReady?'<button class="btn" type="button" id="trip-pick">Elegir en el mapa</button>':''}
    </div>
    <p id="trip-location-status" class="account-message" role="status"></p>
    <label class="trip-visited"><input type="checkbox" name="visited" ${trip.visited?'checked':''}> Ya visité este destino</label>
  </fieldset>`;
}
function bindTripLocation(form,t,tripId,readCover,initial){
  const {destination,country,visited,start}=form.elements;
  const gps=$('#trip-gps'),pick=$('#trip-pick'),status=$('#trip-location-status');
  const suggestions=$('#trip-destinations');
  const submit=form.querySelector('[type=submit]');
  let location=initial.location;
  let visitOverride=initial.visitOverride;
  function showSuggestions(){
    const choices=destinations.get(country.value)??[];
    destination.disabled=!country.value;
    destination.placeholder=country.value?'Buscar ciudad o lugar':'Elige un país primero';
    suggestions.replaceChildren(...choices.map(place=>new Option(place.name,place.name)));
  }
  function showLocation(){
    status.textContent=location?'Pin listo para guardar en tu mapa personal.'
      :country.value?'Elige una ciudad sugerida o marca un lugar en el mapa.'
      :'Elige un país, usa tu ubicación o marca un lugar en el mapa.';
  }
  function setLocation(next,name){
    location=next;
    destination.value=name;
    country.value=geo.country(next?.country)?.code??country.value;
    showSuggestions();
    showLocation();
  }
  destination.oninput=()=>{
    if(!destination.value.trim())location=null;
    else if(location?.source!=='gps'&&location?.source!=='map'){
      const match=knownPlace(destination.value,country.value);
      if(match)location=fromCatalog(match);
      else if(location?.source==='catalog')location=null;
    }
    showLocation();
  };
  country.onchange=()=>setLocation(null,'');
  visited.onchange=()=>{visitOverride=true};
  start.onchange=()=>{if(!visitOverride)visited.checked=Boolean(start.value&&start.value<=todayDate())};
  gps.onclick=()=>{
    if(!navigator.geolocation||!window.isSecureContext){
      status.textContent='La ubicación no está disponible aquí. Puedes elegir el destino en el mapa.';
      return;
    }
    const requestedDestination=destination.value,requestedCountry=country.value;
    const active=()=>form.isConnected&&$('#ov').classList.contains('on');
    const finish=()=>{gps.disabled=false;submit.disabled=false};
    gps.disabled=true;
    submit.disabled=true;
    status.textContent='Buscando tu ubicación…';
    navigator.geolocation.getCurrentPosition(position=>{
      finish();
      if(!active())return;
      if(destination.value!==requestedDestination||country.value!==requestedCountry){showLocation();return}
      const {latitude,longitude}=position.coords;
      const lat=+latitude.toFixed(5),lng=+longitude.toFixed(5);
      const detected=geo.countryAt(lng,lat)??geo.country(country.value);
      if(!detected){
        status.textContent='Selecciona un país para confirmar esta ubicación y vuelve a usar el GPS.';
        country.focus();
        return;
      }
      const nearest=suggestedPlace(lat,lng,detected.code);
      const name=nearest?.name||destination.value.trim();
      setLocation({lat,lng,country:detected.name,source:'gps'},name);
      status.textContent='Ubicación detectada. Confirma el destino y el país antes de guardar.';
      if(!name)destination.focus();
    },error=>{
      finish();
      if(!active())return;
      status.textContent=error.code===1
        ?'El permiso de ubicación está desactivado. Puedes elegir el destino a mano.'
        :'No pudimos obtener tu ubicación. Reintenta o elige el destino a mano.';
    },{timeout:10000,maximumAge:0});
  };
  if(pick)pick.onclick=()=>{
    const data=new FormData(form);
    const previous={view:ui.view,trip:ui.trip};
    const draft=Object.fromEntries(data);
    Object.assign(draft,{id:tripId,cover:readCover(),location,destination:destination.value,
      visited:visited.checked,visitOverride,planning:initial.planning});
    ui.tripPick={t,draft,previous};
    close();
    setPick(true);
  };
  showSuggestions();
  showLocation();
  return ()=>{
    const match=!location&&knownPlace(destination.value,country.value);
    if(match)location=fromCatalog(match);
    const name=destination.value.trim(),nation=geo.country(country.value);
    if(location&&(!name||!nation)){
      status.textContent='Escribe el destino y el país para guardar el pin.';
      (name?country:destination).focus();
      return null;
    }
    if(name&&!location&&visited.checked){
      status.textContent='Marca el destino en el mapa para guardar su ubicación.';
      destination.focus();
      return null;
    }
    return {destination:name,location:location?{lat:location.lat,lng:location.lng,country:nation.name,visited:visited.checked}:null};
  };
}
function finishTripPick(point,country){
  const {t,draft,previous}=ui.tripPick;
  ui.tripPick=null;
  setPick(false);
  if(point){
    const [lng,lat]=point;
    const detected=geo.country(country)??geo.country(draft.country);
    if(detected){
      const nearby=suggestedPlace(lat,lng,detected.code);
      const previousCountry=geo.country(draft.country);
      draft.location={lat:+lat.toFixed(5),lng:+lng.toFixed(5),country:detected.name,source:'map'};
      draft.country=detected.code;
      draft.destination=(previousCountry&&previousCountry!==detected?'':draft.destination.trim())||nearby?.name||'';
    }else toast('Elige un punto en tierra o selecciona el país primero.');
  }
  const kind=previous.view==='escape'?'saved':previous.view==='feed'?'feed':null;
  if(kind){
    ui.view=previous.view;
    ui.trip=previous.trip;
    render();
  }else go(previous.view,{trip:previous.trip});
  tripForm(t,draft);
}
function tripForm(t,draft={}){
  const conns=S.links.filter(l=>l.a===S.me||l.b===S.me).map(l=>l.a===S.me?l.b:l.a),sel=t?t.members:[S.me];
  const tripId=realAccount?(t?.id??draft.id??crypto.randomUUID()):null;
  const trip={...t,...draft};
  const covers=['mont:5','mar:9','city:4','selva:6','desierto:4','mont:11','mar:12','city:7'];let cover=trip.cover||'scene:'+covers[S.trips.length%covers.length];
  if(realAccount){
    trip.start??=todayDate();
    trip.visited??=trip.location?.visited??trip.start<=todayDate();
    trip.visitOverride??=Boolean(t?.location);
    const country=geo.country(trip.location?.country??trip.country);
    const match=trip.destination&&(country?knownPlace(trip.destination,country.code):inferPlace(trip.destination));
    trip.country=country?.code??match?.country.code??'';
    if(match&&!trip.location)trip.location=fromCatalog(match);
  }
  const privacyFields=realAccount?`<label>Visibilidad<select name="privacy">
    <option value="privado">Privado · Solo yo</option>
    <option value="publico" ${trip.privacy==='publico'?'selected':''}>Público · Aparece en Explorar</option>
  </select></label><p class="account-message">Al publicar se comparte el nombre del destino. El pin exacto queda en tu mapa personal.</p>`:
    `<label>¿Quiénes viajan?<div class="checks"><label><input type="checkbox" checked disabled> ${esc(U(S.me).name)} (tú)</label>${conns.map(c=>`<label><input type="checkbox" name="m" value="${c}"${sel.includes(c)?' checked':''}> ${esc(U(c).name)} · ${esc(linked(c,S.me).type)}</label>`).join('')||'<span style="font-weight:400">Conecta con alguien para invitarlo.</span>'}</div></label>
    <label>¿Quién lo puede ver?<select name="privacy">${[['amigos','Solo mis conexiones'],['publico','Público'],['privado','Solo quienes viajan']].map(([v,l])=>`<option value="${v}"${(t?.privacy||'amigos')===v?' selected':''}>${l}</option>`).join('')}</select></label>`;
  modal(head(t?'Editar viaje':trip.planning?'Planear viaje':'Nuevo viaje')+`<div class="mb"><form id="fTrip"><label>Portada<div class="row" id="covers">${covers.map(c=>`<button type="button" data-cv="scene:${c}" style="width:52px;height:52px;border-radius:12px;overflow:hidden;outline:${cover==='scene:'+c?'3px solid var(--blue)':'0'}"><img src="${scene(...c.split(':').map((v,i)=>i?+v:v))}" alt="" style="width:100%;height:100%"></button>`).join('')}</div></label>
  <label>Nombre<input name="title" required ${realAccount?'maxlength="120"':''} value="${esc(trip.title)}" placeholder="Ej. Verano en el norte"></label>
  <div class="two"><label>Inicio<input type="date" name="start" required value="${esc(trip.start)}"></label><label>Fin<input type="date" name="end" value="${esc(trip.end)}"></label></div>
  ${realAccount?locationFields(trip):''}
  <label>Descripción<textarea name="desc" ${realAccount?'maxlength="2000"':''} style="min-height:70px">${esc(trip.desc)}</textarea></label>
  ${privacyFields}
  <button class="btn pri" type="submit">${t?'Guardar cambios':'Crear viaje'}</button></form></div>`);
  $('#covers').onclick=e=>{const b=e.target.closest('[data-cv]');if(!b)return;cover=b.dataset.cv;$('#covers').querySelectorAll('button').forEach(x=>x.style.outline=x===b?'3px solid var(--blue)':'0')};
  const tripFormElement=$('#fTrip');
  const readLocation=realAccount?bindTripLocation(tripFormElement,t,tripId,()=>cover,trip):null;
  tripFormElement.onsubmit=async e=>{
    e.preventDefault();
    const form=e.currentTarget,fd=new FormData(form),button=form.querySelector('[type=submit]');
    if (button.disabled) return;
    const title=fd.get('title').trim(),start=fd.get('start'),end=fd.get('end'),desc=fd.get('desc').trim();
    if (realAccount) {
      if (!title) return toast('Escribe el nombre del viaje.');
      if (end && end<start) return toast('La fecha de fin debe ser igual o posterior al inicio.');
      const location=readLocation();
      if (!location) return;
      const state=S,before=stats(S.me);
      button.disabled=true;
      try {
        const trip=await account.saveTrip(tripId,{title,start,end,desc,cover,privacy:fd.get('privacy'),...location});
        if (S!==state) return;
        if (t) Object.assign(t,trip);
        else S.trips.push(trip);
        S.trips.sort((a,b)=>b.start.localeCompare(a.start));
        syncTripPlaces();
        if ($('#fTrip')!==form || !$('#ov').classList.contains('on')) {
          render();
          return;
        }
        close();
        go('trip',{trip:trip.id});
        toast(trip.privacy==='publico'?'Viaje visible en Explorar.':t?'Viaje actualizado.':'Viaje guardado.');
        checkRewards(before);
      } catch {
        if (S===state) toast('No se pudo guardar el viaje. Vuelve a intentarlo.');
      } finally {
        button.disabled=false;
      }
      return;
    }
    const before=stats(S.me);
    const members=[...new Set([S.me,...fd.getAll('m'),...(t?t.members.filter(x=>x!==S.me&&!conns.includes(x)):[])])];
    const data={title,start,end,desc,privacy:fd.get('privacy'),members,cover};
    if(t)Object.assign(t,data);else{const nt={id:uid(),...data};S.trips.push(nt);ui.trip=nt.id}
    save();close();go('trip',{trip:ui.trip});toast(t?'Viaje actualizado':'Viaje creado. Agrega lugares para pintar tu mapa.');checkRewards(before)};
}
async function markVisited(id,button){
  const state=S,trip=T(id);
  if(!trip?.location||trip.location.visited||button.disabled)return;
  const before=stats(state.me);
  button.disabled=true;
  try {
    const saved=await account.markVisited(id);
    if(S!==state)return;
    trip.location=saved;
    syncTripPlaces();
    render();
    toast('Destino añadido a tu mapa.');
    if(!$('#ov').classList.contains('on'))checkRewards(before);
  } catch {
    if(S===state)toast('No se pudo actualizar el viaje. Vuelve a intentarlo.');
  } finally {
    button.disabled=false;
  }
}
function placeForm(d={}){
  ui.draft=d;const t=T(ui.trip);
  modal(head('Agregar lugar · '+esc(t.title))+`<div class="mb"><form id="fPlace"><label>Buscar destino<input name="q" list="gaz" placeholder="Cusco, Cartagena, Tokio…" value="${esc(d.q||'')}"></label><datalist id="gaz">${GAZ.map(g=>`<option value="${esc(g[0]+', '+g[1])}">`).join('')}</datalist>
  <button type="button" class="btn" data-a="pick">${ico('pin','style="width:16px;height:16px;vertical-align:-3px"')} ¿No aparece? Márcalo en el mapa</button>
  <div class="two"><label>Nombre<input name="name" required value="${esc(d.name||'')}"></label><label>País<input name="country" required list="ctry" value="${esc(d.country||'')}"></label></div><datalist id="ctry">${Object.keys(C).map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
  <div class="two"><label>Latitud<input name="lat" type="number" step="any" required value="${d.lat??''}"></label><label>Longitud<input name="lng" type="number" step="any" required value="${d.lng??''}"></label></div>
  <div class="two"><label>Fecha de visita<input type="date" name="date" value="${d.date||t.start||''}"></label><label>Tipo<select name="cat">${['Ciudad','Naturaleza','Playa','Atracción','Restaurante','Hospedaje','Otro'].map(c=>`<option${d.cat===c?' selected':''}>${c}</option>`).join('')}</select></label></div>
  <button class="btn pri">Agregar al mapa</button></form></div>`);
  const f=$('#fPlace');
  f.q.oninput=()=>{const g=GAZ.find(g=>(g[0]+', '+g[1])===f.q.value);if(g){f.name.value=g[0];f.country.value=g[1];f.lat.value=g[2];f.lng.value=g[3]}};
  f.onsubmit=e=>{e.preventDefault();const lat=+f.lat.value,lng=+f.lng.value;if(Math.abs(lat)>90||Math.abs(lng)>180)return toast('Coordenadas fuera de rango');
    const before=stats(S.me),p={id:uid(),trip:t.id,name:f.name.value.trim(),country:f.country.value.trim(),lat,lng,date:f.date.value,cat:f.cat.value};
    S.places.push(p);save();close();ui.mplace=p.id;go('trip',{trip:t.id,tab:'route'});ui.tab='route';render();toast(p.name+' ya está en tu mapa');checkRewards(before)};
}
function resize(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const img=new Image();img.onload=()=>{const sc=Math.min(1,1080/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);c.getContext('2d').drawImage(img,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.72))};img.onerror=rej;img.src=r.result};r.onerror=rej;r.readAsDataURL(file)})}
function postForm(tripId,post){
  const mine=S.trips.filter(isMember);if(!mine.length){toast('Primero crea un viaje');return tripForm()}
  let tid=post?.trip||tripId||ui.trip&&isMember(T(ui.trip))&&ui.trip||mine[0].id,photos=[...(post?.photos||[])];
  const placeOpts=()=>`<option value="">Sobre todo el viaje</option>`+S.places.filter(p=>p.trip===tid).map(p=>`<option value="${p.id}"${post?.place===p.id?' selected':''}>${esc(p.name)}</option>`).join('');
  modal(head(post?'Editar publicación':'Nueva publicación')+`<div class="mb"><form id="fPost">
  <label>Fotos<input type="file" name="files" accept="image/*" multiple></label><div class="prev" id="prev"></div>
  <div class="two"><label>Viaje<select name="trip"${post?' disabled':''}>${mine.map(t=>`<option value="${t.id}"${t.id===tid?' selected':''}>${esc(t.title)}</option>`).join('')}</select></label><label>Lugar<select name="place">${placeOpts()}</select></label></div>
  <label>Título<input name="title" required value="${esc(post?.title)}" placeholder="El mejor atardecer"></label>
  <label>Tu historia o reseña<textarea name="text" required placeholder="Qué hiciste, qué recomiendas, cuánto costó…">${esc(post?.text)}</textarea></label>
  <div class="two"><label>Puntuación<select name="rating">${[5,4,3,2,1,0].map(n=>`<option value="${n}"${(post?.rating??5)===n?' selected':''}>${n?'★'.repeat(n):'Sin puntuar'}</option>`).join('')}</select></label><label>Fecha<input type="date" name="date" value="${post?.date||new Date().toISOString().slice(0,10)}"></label></div>
  <button class="btn pri">${post?'Guardar':'Compartir'}</button></form></div>`);
  const f=$('#fPost'),prev=()=>{$('#prev').innerHTML=photos.map((s,i)=>`<div><img src="${src(s)}" alt="Foto ${i+1}"><button type="button" data-rm="${i}" aria-label="Quitar foto">×</button></div>`).join('')};prev();
  $('#prev').onclick=e=>{const i=e.target.dataset.rm;if(i!=null){photos.splice(+i,1);prev()}};
  f.trip.onchange=()=>{tid=f.trip.value;f.place.innerHTML=placeOpts()};
  f.files.onchange=async()=>{for(const file of [...f.files.files].slice(0,10)){try{photos.push(await resize(file))}catch(e){toast('No se pudo leer '+file.name)}}f.files.value='';prev()};
  f.onsubmit=e=>{e.preventDefault();const before=stats(S.me),d={place:f.place.value||null,title:f.title.value.trim(),text:f.text.value.trim(),rating:+f.rating.value,date:f.date.value||new Date().toISOString().slice(0,10),photos};
    if(post)Object.assign(post,d);else S.posts.push({id:uid(),trip:tid,author:S.me,likes:[],comments:[],...d});
    save();close();if(!post)go('home');else render();toast(post?'Publicación actualizada':'Publicado');checkRewards(before)};
}
function connsModal(id=S.me){
  const ls=S.links.filter(l=>l.a===id||l.b===id),opts=S.users.filter(u=>u.id!==S.me&&!linked(u.id,S.me));
  modal(head('Conexiones de '+esc(U(id).handle))+`<div class="mb">${ls.map(l=>{const o=l.a===id?l.b:l.a;return `<div class="row" style="justify-content:space-between;padding:8px 0"><button class="row" data-a="user" data-id="${o}">${av(o)}<span style="text-align:start"><b>${esc(U(o).handle)}</b><br><small style="color:var(--mut)">${esc(U(o).name)} · ${esc(l.type)}</small></span></button>${id===S.me?`<button class="btn" data-a="unlink" data-id="${o}">Quitar</button>`:''}</div>`}).join('')||'<p style="color:var(--mut)">Sin conexiones todavía.</p>'}
  ${id===S.me&&opts.length?`<h3 style="font-size:14px;margin:18px 0 8px">Sugerencias</h3>${opts.map(u=>`<div class="row" style="justify-content:space-between;padding:8px 0"><span class="row">${av(u.id)}<b>${esc(u.handle)}</b></span><button class="btn pri" data-a="connect" data-id="${u.id}">Conectar</button></div>`).join('')}`:''}</div>`);
}
function connectModal(id){
  modal(head('Conectar con '+esc(U(id).handle))+`<div class="mb"><form id="fLink"><label>¿Qué son?<select name="type"><option>Amigos</option><option>Pareja</option><option>Familia</option><option>Grupo de viaje</option></select></label><button class="btn pri">Conectar</button></form></div>`);
  $('#fLink').onsubmit=e=>{e.preventDefault();S.links.push({a:S.me,b:id,type:e.target.type.value});save();close();render();toast('Ahora estás conectado con '+U(id).name)};
}
function profileModal(){
  const u=U(S.me);
  if (realAccount) {
    modal(head('Editar perfil')+`<div class="mb"><form id="fProf">
      <label>Nombre<input name="name" required maxlength="80" value="${esc(u.name)}"></label>
      <label>Usuario<input name="handle" required pattern="[A-Za-z0-9][A-Za-z0-9_.]{2,29}" maxlength="30" value="${esc(u.handle)}"></label>
      <label>Bio<input name="bio" maxlength="250" value="${esc(u.bio)}"></label>
      <button class="btn pri" type="submit">Guardar</button>
    </form></div>`);
    $('#fProf').onsubmit=async event=>{
      event.preventDefault();
      const form=event.currentTarget,button=form.querySelector('button'),state=S;
      if (button.disabled) return;
      button.disabled=true;
      try {
        const profile=await account.saveProfile(state.me,new FormData(form));
        if (S!==state) return;
        Object.assign(u,profile);
        if ($('#fProf')===form) close();
        render();
        toast('Perfil guardado.');
      } catch (error) {
        if (S===state) toast(account.profileError(error));
      } finally {
        button.disabled=false;
      }
    };
    return;
  }
  modal(head('Editar perfil')+`<div class="mb"><form id="fProf"><label>Nombre<input name="name" required value="${esc(u.name)}"></label><label>Usuario<input name="handle" required value="${esc(u.handle)}"></label><label>Bio<input name="bio" value="${esc(u.bio||'')}"></label><button class="btn pri">Guardar</button></form>
  <div style="border-top:1px solid var(--line);margin-top:18px;padding-top:14px;display:grid;gap:8px"><button class="btn" data-a="newUser">Crear otra cuenta (demo)</button><button class="btn" data-a="reset">Restaurar datos de ejemplo</button><small style="color:var(--mut)">Prototipo: los datos se guardan solo en este navegador.</small></div></div>`);
  $('#fProf').onsubmit=e=>{e.preventDefault();Object.assign(u,{name:e.target.name.value.trim(),handle:e.target.handle.value.trim().replace(/\s+/g,'.').toLowerCase(),bio:e.target.bio.value.trim()});save();close();render();toast('Perfil guardado')};
}
function userModal(){
  modal(head('Crear cuenta')+`<div class="mb"><form id="fUser"><label>Nombre<input name="name" required></label><label>Usuario<input name="handle" required placeholder="mi.usuario"></label><label>Bio<input name="bio"></label><button class="btn pri">Crear y entrar</button></form></div>`);
  $('#fUser').onsubmit=e=>{e.preventDefault();const u={id:uid(),name:e.target.name.value.trim(),handle:e.target.handle.value.trim().replace(/\s+/g,'.').toLowerCase(),bio:e.target.bio.value.trim()};S.users.push(u);S.me=u.id;save();close();ui.mplace=null;go('home');drawMap();toast('Bienvenido, '+u.name+'. Crea tu primer viaje.')};
}
function like(id,force){
  const p=S.posts.find(x=>x.id===id);if(!p)return;const i=p.likes.indexOf(S.me);
  if(i<0)p.likes.push(S.me);else if(!force)p.likes.splice(i,1);save();
  const inModal=$('#ov').classList.contains('on');render();if(inModal)detail(id);
}

/* ---------- eventos ---------- */
const switchUser=v=>{S.me=v;ui.mplace=null;save();go('home');drawMap(homeFocus())};
document.addEventListener('change',e=>{if(e.target.id==='musfile'){musLoad(e.target.files[0]);e.target.value=''}});
document.addEventListener('toggle',e=>{const k=e.target.dataset?.k;if(k)e.target.open?ui.open.add(k):ui.open.delete(k)},true);
$('#who').onchange=e=>switchUser(e.target.value);
document.addEventListener('change',e=>{if(e.target.id==='who2')switchUser(e.target.value)});
$('#ov').onclick=e=>{if(e.target.id==='ov')close()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S){close();if(ui.tripPick)finishTripPick();else if(ui.pick)setPick(false)}});
document.addEventListener('submit',e=>{const id=e.target.dataset?.c;if(!id)return;e.preventDefault();const t=e.target.t.value.trim();if(!t)return;const p=S.posts.find(x=>x.id===id);p.comments.push({u:S.me,t});save();const inM=!!e.target.dataset.in;render();if(inM)detail(id)});
document.addEventListener('dblclick',e=>{const m=e.target.closest('[data-dbl]');if(!m)return;const h=m.querySelector('.heart');h.classList.remove('go');void h.offsetWidth;h.classList.add('go');setTimeout(()=>like(m.dataset.dbl,true),450)});
document.addEventListener('scroll',e=>{const s=e.target;if(!s.classList?.contains('slides'))return;const i=Math.round(s.scrollLeft/s.clientWidth);s.parentElement.querySelectorAll('.dots i').forEach((d,j)=>d.classList.toggle('on',i===j))},true);
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b||b.disabled||!S)return;const a=b.dataset.a,id=b.dataset.id;
  const A={
    go:()=>{close();go(b.dataset.v)},close,
    trip:()=>{close();go('trip',{trip:id,tab:'grid'})},
    user:()=>{close();go('profile',{user:id})},
    post:()=>detail(id),like:()=>like(id),
    mapplace:()=>{const p=S.places.find(x=>x.id===id);if(!p)return;close();ui.mplace=id;go('home');drawMap({center:[p.lng,p.lat],zoom:7});$('#mapblock').scrollIntoView({behavior:'smooth'})},
    create:()=>realAccount?tripForm():postForm(id),newTrip:()=>tripForm(),editTrip:()=>tripForm(T(ui.trip)),newPlace:()=>placeForm(),
    pick:()=>{const f=$('#fPlace');ui.draft={name:f.name.value,country:f.country.value,date:f.date.value,cat:f.cat.value};ui.back={view:ui.view,trip:ui.trip};close();setPick(true)},
    cancelPick:()=>{if(ui.tripPick)finishTripPick();else{setPick(false);placeForm(ui.draft)}},
    tab:()=>{ui.tab=id;render()},
    moreSocial:()=>{const kind=socialKind();if(kind)void fetchSocial(kind)},
    tripLike:()=>reactToTrip(id,'like'),
    tripBookmark:()=>reactToTrip(id,'bookmark'),
    tripComments:()=>tripComments(id),
    visitTrip:()=>markVisited(id,b),
    planTrip:()=>tripForm(null,{planning:true,start:'',visited:false,visitOverride:true}),
    planSavedTrip:()=>{
      const trip=publicTrip(id);
      if(trip)tripForm(null,{title:trip.title,destination:trip.destination,planning:true,start:'',visited:false,visitOverride:true});
    },
    avatar:avModal,
    dance:()=>danceStart(id),dancestop:danceStop,mic:()=>MIC.on?(micStop(),danceStop()):micStart(),micauto:()=>{MIC.auto=!MIC.auto;danceBar()},musfile:()=>{if(MIC.on)micStop();$('#musfile').click()},musclear:musClear,mustap:musTap,bpm:()=>{MUS.bpm=Math.min(200,Math.max(60,MUS.bpm+(+id)));danceBar()},
    rhythm:()=>{S.rhythm=!S.rhythm;save();if(S.rhythm&&AV.dance&&!AV.dance.stop)beatStart();else beatStop();danceBar()},dances:()=>{const el=$('#dancebar');el.hidden=!el.hidden;if(el.hidden)danceStop();danceBar();avFrame()},
    cont:()=>{ui.cont=id;render()},
    country:()=>{const p=stats(S.me).places.find(q=>q.country===id);go('profile');ui.cont=p?contOf(p):null;ui.open.add('c:'+id);render();setTimeout(()=>document.querySelector(`details[data-k="c:${CSS.escape(id)}"]`)?.scrollIntoView({behavior:'smooth',block:'start'}),60)},
    zin:()=>zoomAt(.6,V.x+V.w/2,V.y+V.w*AR()/2),zout:()=>zoomAt(1/.6,V.x+V.w/2,V.y+V.w*AR()/2),zreset:()=>drawMap(V.w<VW-1?{center:[0,14],zoom:1}:homeFocus()),
    conns:()=>connsModal(id),connect:()=>connectModal(id),editProfile:profileModal,newUser:userModal,
    signOut:async ()=>{
      b.disabled=true;
      try {
        await account.signOut();
      } catch {
        toast('No se pudo cerrar la sesión. Vuelve a intentarlo.');
      } finally {
        b.disabled=false;
      }
    },
    unlink:()=>{S.links=S.links.filter(l=>!((l.a===S.me&&l.b===id)||(l.b===S.me&&l.a===id)));save();render();connsModal()},
    editpost:()=>postForm(null,S.posts.find(x=>x.id===id)),
    delpost:()=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent='¿Seguro? Toca otra vez';return}S.posts=S.posts.filter(x=>x.id!==id);save();close();render();toast('Publicación borrada')},
    delplace:()=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent='¿Seguro?';return}S.places=S.places.filter(x=>x.id!==id);S.posts.forEach(p=>{if(p.place===id)p.place=null});if(ui.mplace===id)ui.mplace=null;save();render();toast('Lugar quitado')},
    reset:()=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Toca otra vez para confirmar';return}S=seed();save();close();ui.mplace=null;go('home');drawMap(homeFocus());toast('Datos de ejemplo restaurados')}
  };
  A[a]?.();
});
let dashboardInitialized=false;
function initDashboard() {
  if (dashboardInitialized) return;
  dashboardInitialized=true;
  initMap();
  try { avInit(); } catch (err) { console.error(err); $('#avcard')?.classList.add('nogl'); }
}
const shell=$('#app-shell');
if (realAccount) {
  document.querySelectorAll('[data-demo]').forEach(el=>{el.hidden=true});
  document.querySelectorAll('[data-real]').forEach(el=>{el.hidden=false});
  document.querySelectorAll('[data-a=create]').forEach(button=>{
    button.setAttribute('aria-label','Nuevo viaje');
    if (button.querySelector('span')) button.querySelector('span').textContent='Crear viaje';
  });
  void account.start({
    open(state) {
      const prefs=loadAvatarPreferences(state.me);
      S=state;
      S.avatars=prefs.avatar?{[S.me]:prefs.avatar}:{};
      S.rhythm=!!prefs.rhythm;
      S.social={feed:{trips:[]},saved:{trips:[]}};
      S.socialPending=new Set();
      ui.mplace=null;
      syncTripPlaces();
      shell.hidden=false;
      initDashboard();
      S.seen[S.me]=badges(stats(S.me)).filter(b=>b.done).map(b=>b.id);
      go('home',{user:null,trip:null,mplace:null,cont:null});
    },
    close() {
      if (S) {
        danceStop();
        if (MUS.url) musClear();
        AV.dance=null;
        AV.anim=null;
        AV.party=0;
        clearTimeout(AV.bubbleT);
        $('#bubble').classList.remove('on');
        $('#dancebar').hidden=true;
        $('#rbtn').hidden=true;
      }
      shell.hidden=true;
      ui.tripPick=null;
      setPick(false);
      close();
      $('#content').replaceChildren();
      $('#modal').replaceChildren();
      $('#toast').classList.remove('on');
      S=null;
    },
  });
} else {
  $('#account-screen').hidden=true;
  if (account.enabled) $('#real-mode-link').hidden=false;
  shell.hidden=false;
  initDashboard();
  S.seen[S.me]=S.seen[S.me]||badges(stats(S.me)).filter(b=>b.done).map(b=>b.id);
  render();
}
}
