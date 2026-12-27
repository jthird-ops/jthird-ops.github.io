(()=>{
document.querySelectorAll('.pics').forEach(p=>{if(p.querySelector('img[src*=route3d]')||[...p.querySelectorAll('figcaption')].some(c=>/산행 ?경로|등산지도|Google Earth/.test(c.textContent)))p.classList.add('keep')});
const first=document.querySelector('.logsec');
const items=[['산행기록',first?first.id:'log'],['개요','about'],['코스','course'],['인증장소','cert'],['가는 길','way'],['주차','park'],['맛집','eat'],['다른 산행기','others']]
 .filter(x=>document.getElementById(x[1]));
const bar=document.createElement('nav');bar.className='jump';bar.setAttribute('aria-label','페이지 바로가기');
const nav=document.querySelector('header.nav');
const wide=()=>innerWidth>=1000;
const offset=()=>wide()?nav.offsetHeight+28:nav.offsetHeight+bar.offsetHeight+28;
const h1=document.querySelector('h1');if(h1){const sm=h1.querySelector('small');const nm=(sm?h1.textContent.replace(sm.textContent,''):h1.textContent).trim();const d=document.createElement('div');d.className='jn';const no=(location.pathname.match(/mt-(\d{3})/)||[])[1];d.textContent=(no?no+" ":"")+nm;if(sm){const s=document.createElement('small');s.textContent=sm.textContent;d.append(s)}bar.append(d)}
items.forEach(([t,id])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.dataset.id=id;
 b.onclick=()=>{const el=document.getElementById(id);scrollTo({top:el.getBoundingClientRect().top+scrollY-offset(),behavior:'smooth'});let n=0;const fix=()=>{const d=el.getBoundingClientRect().top-offset();if(Math.abs(d)>6&&n++<5){scrollBy({top:d,behavior:'smooth'});setTimeout(fix,900)}};setTimeout(fix,900)};bar.append(b)});
document.body.append(bar);
function upd(){
 bar.style.top=wide()?'':(nav.offsetTop+nav.offsetHeight+6)+'px';
 const info=document.getElementById('info').getBoundingClientRect(), foot=document.querySelector('footer').getBoundingClientRect();
 bar.classList.toggle('show',info.top<innerHeight*.5&&foot.top>innerHeight*.7);
 let cur=null,best=-1e9;
 items.forEach(([t,id])=>{const y=document.getElementById(id).getBoundingClientRect().top;if(y<=offset()+40&&y>best){best=y;cur=id}});
 bar.querySelectorAll('button').forEach(b=>{const on=b.dataset.id===cur;
  if(on&&!b.classList.contains('on')&&!wide())bar.scrollLeft=b.offsetLeft-bar.clientWidth/2+b.offsetWidth/2;
  b.classList.toggle('on',on)});
}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
})();
