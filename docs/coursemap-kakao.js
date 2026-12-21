(()=>{if(window.__cmLoad)return;window.__cmLoad=1;const C=window.CM_DATA,el=document.getElementById('cmap');if(!C||!el)return;
const KEY='54e9b5059a1d51d2de6f9616d792e284';
let done=false;
function ld(src,cb){const s=document.createElement('script');s.src=src;s.onload=()=>cb&&cb(true);s.onerror=()=>cb&&cb(false);document.head.appendChild(s)}
function fallback(){if(done)return;done=true;el.innerHTML='';
 ld('https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js',ok=>{if(ok)ld('coursemap.js?v=6')})}
function init(){
 if(window.__cmInit)return;window.__cmInit=1;
 const kk=kakao.maps,D=C.lines,M=C.marks,keys=Object.keys(D);
 const ll=p=>new kk.LatLng(p[0],p[1]);
 const map=new kk.Map(el,{center:ll(M.length?M[0].p:D[keys[0]].pts[0]),level:6});
 map.setZoomable(false);
 map.setMapTypeId(kk.MapTypeId.SKYVIEW);
 const tc=document.createElement('div');tc.className='kk-tc';
 [['위성',kk.MapTypeId.SKYVIEW],['지도',kk.MapTypeId.ROADMAP]].forEach(([t,id],i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;if(!i)b.className='on';
  b.onclick=()=>{map.setMapTypeId(id);tc.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};tc.append(b)});
 el.appendChild(tc);
 const go=document.createElement('a');go.className='kk-go';go.target='_blank';go.rel='noopener';go.textContent='카카오맵에서 크게 보기 ↗';
 const h1=document.querySelector('h1'),nm=(h1?h1.textContent.trim():'산')+' 등산코스';
 const upd=()=>{const c=map.getCenter();go.href='https://map.kakao.com/link/map/'+encodeURIComponent(nm)+','+c.getLat()+','+c.getLng()};
 go.addEventListener('click',upd);go.addEventListener('mouseenter',upd);go.addEventListener('focus',upd);upd();
 el.appendChild(go);
 map.addControl(new kk.ZoomControl(),kk.ControlPosition.RIGHT);
 const pal=['#ff4d6d','#3fb6ff','#ffb877','#7be26b','#c792ff','#ffd84d'],lay={};
 keys.forEach((k,i)=>{lay[k]=new kk.Polyline({map,path:D[k].pts.map(ll),strokeWeight:4,strokeColor:pal[i%4],strokeOpacity:.95,strokeStyle:'solid'})});
 const mk=M.map(m=>{const d=document.createElement('div');d.className='kk-m'+(m.big?' kkb':'');
  d.innerHTML='<i></i><span class="kk-l"></span>';d.querySelector('.kk-l').textContent=m.n;
  d.dataset.d=m.d||'top';
  return {m,d,o:new kk.CustomOverlay({position:ll(m.p),content:d,yAnchor:.5,xAnchor:.5,zIndex:5})}});
 function marks(ks){mk.forEach(({m,d,o})=>{const vis=!m.c||!ks||m.c.some(c=>ks.includes(c));const perm=m.c?(ks?vis:!!m.perm):!!m.perm;
  d.dataset.vis=vis?1:0;if(!vis){o.setMap(null);return}d.classList.toggle('perm',true);o.setMap(map)});setTimeout(declutter,60)}
 function declutter(){const C8=['top','bottom','right','left','tr','br','tl','bl'];
  const L=mk.filter(x=>x.d.dataset.vis!=='0'&&x.d.isConnected).sort((a,b)=>(b.m.big?1:0)-(a.m.big?1:0));
  L.forEach(({d})=>d.classList.remove('hide'));
  const dots=L.map(({d})=>d.querySelector('i').getBoundingClientRect());
  const pl=[];const hit=(l,i)=>pl.some(q=>l.left<q.right+4&&l.right>q.left-4&&l.top<q.bottom+3&&l.bottom>q.top-3)||dots.some((q,j)=>j!==i&&l.left<q.right+3&&l.right>q.left-3&&l.top<q.bottom+3&&l.bottom>q.top-3);
  L.forEach(({m,d},i)=>{const lab=d.querySelector('.kk-l');const pref=m.d&&C8.includes(m.d)?m.d:'top';const order=[pref,...C8.filter(x=>x!==pref)];
   let ok=false;for(const c of order){d.dataset.d=c;const l=lab.getBoundingClientRect();if(!l.width){ok=true;break}if(!hit(l,i)){pl.push(l);ok=true;break}}
   if(!ok){d.dataset.d=pref;d.classList.add('hide')}})}
 marks(null);
 function bounds(qs){const b=new kk.LatLngBounds();qs.forEach(q=>D[q].pts.forEach(p=>b.extend(ll(p))));return b}
 const baseH=el.clientHeight||420;
 function fit(qs,sel){
  let hh=baseH;
  if(sel){const la=[],lo=[];qs.forEach(q=>D[q].pts.forEach(p=>{la.push(p[0]);lo.push(p[1])}));
   const h=(Math.max(...la)-Math.min(...la))*111000,w=Math.max(1,(Math.max(...lo)-Math.min(...lo))*88000);
   hh=Math.round(Math.min(Math.max(baseH,el.clientWidth*(h/w)+70),Math.max(baseH,innerHeight*.78),780))}
  if(Math.abs(el.clientHeight-hh)>2){el.style.height=hh+'px';map.relayout()}
  map.setBounds(bounds(qs),44,24,44,24)}
 fit(keys);
 const note=document.getElementById('cmnote'),rows=[...document.querySelectorAll('tr.cm-row[data-c]')];
 const base=note.textContent;
 function show(ks){marks(ks);rows.forEach(r=>r.classList.toggle('on',!!ks&&r.dataset.c===ks.join(',')));
  keys.forEach(q=>{const on=!ks||ks.includes(q);lay[q].setOptions({strokeOpacity:ks?(on?1:.18):.95,strokeWeight:ks&&on?6:4,zIndex:on&&ks?10:1})});
  if(ks){fit(ks,true);note.textContent=ks.map(q=>D[q].name).join(' · ')+' · 선 출처: '+(ks.length==1&&D[ks[0]].src?D[ks[0]].src:'나의 GPS 기록');
   const r=el.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)el.scrollIntoView({behavior:'smooth',block:'center'})}else{fit(keys);note.textContent=base}}
 rows.forEach(r=>{const go=()=>show(r.classList.contains('on')?null:r.dataset.c.split(','));r.addEventListener('click',go);r.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
 el.classList.add('kk');
 setTimeout(()=>{map.relayout();fit(keys);declutter()},300);
 kk.event.addListener(map,'idle',declutter);
 done=true;
}
const t=setTimeout(fallback,6000);
ld('https://dapi.kakao.com/v2/maps/sdk.js?appkey='+KEY+'&autoload=false',ok=>{
 if(!ok||!window.kakao||!kakao.maps){clearTimeout(t);fallback();return}
 try{kakao.maps.load(()=>{try{init();clearTimeout(t)}catch(e){clearTimeout(t);fallback()}})}catch(e){clearTimeout(t);fallback()}});
})();
