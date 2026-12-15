(()=>{const C=window.CM_DATA,el=document.getElementById('cmap');if(!C||!el||!window.L)return;
const D=C.lines,M=C.marks,keys=Object.keys(D);
const map=L.map(el,{scrollWheelZoom:false,tap:false}).setView(M[0].p,13);
const sat=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:'Imagery © Esri, Maxar, Earthstar Geographics'}).addTo(map);
const topo=L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',{maxZoom:17,subdomains:'abc',attribution:'© OpenTopoMap (CC-BY-SA), © OpenStreetMap contributors'});
L.control.layers({'위성':sat,'지형도':topo},null,{collapsed:false,position:'topright'}).addTo(map);
const pal=['#ff4d6d','#3fb6ff','#ffb877','#7be26b','#c792ff','#ffd84d'],lay={};
keys.forEach((k,i)=>{lay[k]=L.polyline(D[k].pts,{color:pal[i%4],weight:4,opacity:.95}).addTo(map)});
const mk=M.map(m=>({m,o:L.circleMarker(m.p,{radius:m.big?6:4,color:'#fff',weight:2,fillColor:'#0a0d16',fillOpacity:1})}));
function marks(ks){mk.forEach(({m,o})=>{const vis=!m.c||!ks||m.c.some(c=>ks.includes(c));const perm=m.c?(ks?vis:!!m.perm):!!m.perm;
 o.unbindTooltip();if(!vis){if(map.hasLayer(o))map.removeLayer(o);return}
 o.bindTooltip(m.n,{permanent:perm,direction:m.d||'top',className:'cm-lab',offset:m.d==='left'?[-6,0]:m.d==='right'?[6,0]:[0,m.d==='bottom'?6:-6]});if(!map.hasLayer(o))o.addTo(map)})}
marks(null);
const all=L.featureGroup(Object.values(lay));const fit=g=>map.fitBounds(g.getBounds(),{paddingTopLeft:[24,44],paddingBottomRight:[24,44]});fit(all);
const note=document.getElementById('cmnote'),rows=[...document.querySelectorAll('tr.cm-row[data-c]')];
const base=note.textContent;
function show(ks){marks(ks);rows.forEach(r=>r.classList.toggle('on',!!ks&&r.dataset.c===ks.join(',')));
 for(const q of keys){const on=!ks||ks.includes(q);lay[q].setStyle({opacity:ks?(on?1:.18):.95,weight:ks&&on?6:4});if(ks&&on)lay[q].bringToFront()}
 if(ks){fit(L.featureGroup(ks.map(q=>lay[q])));note.textContent=ks.map(q=>D[q].name).join(' · ')+' · 선 출처: '+(ks.length==1&&D[ks[0]].src?D[ks[0]].src:'나의 GPS 기록');
  const r=el.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)el.scrollIntoView({behavior:'smooth',block:'center'})}else{fit(all);note.textContent=base}}
rows.forEach(r=>{const go=()=>show(r.classList.contains('on')?null:r.dataset.c.split(','));r.addEventListener('click',go);r.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
})();
