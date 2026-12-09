{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>n==null?'n/a':Math.round(n).toLocaleString('en-US');
const usd=n=>n==null?'n/a':'$'+Math.round(n).toLocaleString('en-US');
const pct=n=>n==null?'n/a':(n>0?'+':'')+n.toFixed(0)+'%';
const lerp=(a,b,t)=>a+(b-a)*t;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(stops,t)=>{t=Math.max(0,Math.min(1,t));const k=t*(stops.length-1),i=Math.min(stops.length-2,Math.floor(k)),f=k-i,a=hex(stops[i]),b=hex(stops[i+1]);return 'rgb('+a.map((v,j)=>Math.round(lerp(v,b[j],f))).join(',')+')'};

const MODES={
  opp:{label:'Opportunity',get:z=>z.score,stops:['#fff1d6','#f6b26b','#d9480f','#7a1f04'],lo:'Weaker',hi:'Stronger',dom:[0,100],tip:z=>'Score '+fmt(z.score)},
  growth:{label:'Growth since 2010',get:z=>z.g,stops:['#a5492a','#d9b9a6','#d4d6d0','#7fbfa8','#0b6b5d'],lo:'−20% or less',hi:'+100% or more',dom:[-20,100],tip:z=>pct(z.g)},
  left:{label:'Income after housing',get:z=>z.left,stops:['#e3f2ee','#8fcabc','#2a8f7c','#0d4f44'],lo:'$20k',hi:'$110k',dom:[20000,110000],tip:z=>usd(z.left)},
  income:{label:'Household income',get:z=>z.mhi,stops:['#e3eef8','#8db7df','#2e6fb2','#123d73'],lo:'$35k',hi:'$160k',dom:[35000,160000],tip:z=>usd(z.mhi)},
  home:{label:'Home value',get:z=>z.hv,stops:['#efe7f6','#b79ad6','#6f3fa6','#3b1564'],lo:'$100k',hi:'$900k',dom:[100000,900000],tip:z=>usd(z.hv)},
  gap:{label:'Miles to nearest hall',get:z=>z.hd,stops:['#f2f2ee','#c9b48a','#8c6a2f','#4a3408'],lo:'0 mi',hi:'20+ mi',dom:[0,20],tip:z=>z.hd.toFixed(1)+' mi'}
};
let mode='opp',D,map,zipLayer,barLayer,hallLayer,ringLayer,circles=[];

const HOME={name:'Butler Beach',lat:29.8003,lon:-81.2633};
const ROAD=1.3,MPH=40;
const cmMin=mi=>Math.max(5,Math.round(mi*ROAD/MPH*60));
const maxCommute=()=>+(document.getElementById('maxCm')?.value||0);
const inReach=z=>!maxCommute()||z.ct<=maxCommute();
const pctRank=(arr,v)=>{if(v==null)return null;let b=0;for(const x of arr)if(x<v)b++;return b/(arr.length-1||1)};
const FACTORS=[
  {k:'g',label:'Population growth since 2010',help:'Where people are moving',get:z=>z.g},
  {k:'left',label:'Spending power',help:'Household income left after housing costs',get:z=>z.left},
  {k:'pop',label:'Population',help:'More people within the ZIP',get:z=>z.pop},
  {k:'hd',label:'Distance from an existing hall',help:'Farther is better, capped at 20 miles',get:z=>Math.min(z.hd,20)},
  {k:'cost',label:'Low real-estate cost',help:'Cheaper homes as a stand-in for cheaper rent',get:z=>z.hv==null?null:-z.hv}];
const PRESETS={'Balanced':[5,5,3,4,3],'Affordable gap':[4,5,2,5,5],'Growth chaser':[8,4,3,4,1]};
let W=[...PRESETS['Balanced']];
function scoreAll(Z){
  const cols=FACTORS.map(f=>Z.map(f.get).filter(v=>v!=null));
  for(const z of Z){
    const parts=FACTORS.map((f,i)=>[pctRank(cols[i],f.get(z)),W[i]]).filter(p=>p[0]!=null&&p[1]>0);
    const w=parts.reduce((s,p)=>s+p[1],0);z.score=w?Math.round(100*parts.reduce((s,p)=>s+p[0]*p[1],0)/w):0;
  }
}
function drawSliders(){
  document.getElementById('sliders').innerHTML=FACTORS.map((f,i)=>`<div class="sl"><label for="w${i}">${esc(f.label)}</label><output id="o${i}" for="w${i}"></output><small>${esc(f.help)}</small><input type="range" id="w${i}" min="0" max="10" step="1" value="${W[i]}"></div>`).join('');
  document.getElementById('presets').innerHTML=Object.keys(PRESETS).map(p=>`<button type="button" data-p="${esc(p)}" aria-pressed="false">${esc(p)}</button>`).join('');
  showWeights();
}
function showWeights(){
  const t=W.reduce((a,b)=>a+b,0)||1;
  FACTORS.forEach((f,i)=>{document.getElementById('w'+i).value=W[i];document.getElementById('o'+i).textContent=Math.round(100*W[i]/t)+'%'});
  document.querySelectorAll('#presets button').forEach(b=>b.setAttribute('aria-pressed',PRESETS[b.dataset.p].join()===W.join()));
  document.getElementById('scoreNote').textContent='Score 0–100: each ZIP is ranked against the other 98 on every factor, then the ranks are blended using your weights ('+FACTORS.map((f,i)=>f.label.toLowerCase()+' '+Math.round(100*W[i]/t)+'%').join(', ')+'). Click a row to zoom.';
}
function rescore(){scoreAll(D.zips);if(mode==='opp')for(const [z,c] of circles)c.setStyle({fillColor:colorFor(z)});showWeights();drawRank()}
function colorFor(z){const m=MODES[mode],v=m.get(z);if(v==null)return '#9aa09c';return mix(m.stops,(v-m.dom[0])/(m.dom[1]-m.dom[0]))}

function zipTip(z){return `<b>${esc(z.city)} ${esc(z.z)}</b> <span style="color:#59625c">· ${esc(MODES[mode].label)}: ${esc(MODES[mode].tip(z))}</span><br>${fmt(z.pop)} people · ${pct(z.g)} since 2010 · income ${usd(z.mhi)} · nearest hall ${z.hd.toFixed(1)} mi · about ${z.ct} min from home`}
function zipPop(z){
  const near=D.venues.filter(v=>v.k==='hall').map(h=>[dist(z.lat,z.lon,h.lat,h.lon),h]).sort((a,b)=>a[0]-b[0]).slice(0,3);
  return `<div class="pop"><h3>${esc(z.city)} ${esc(z.z)}</h3><div style="color:#59625c">${esc(z.county)} County · ${z.mi} mi from St. Augustine</div><dl><dt>Commute from Butler Beach</dt><dd>about ${z.ct} min (${z.cm.toFixed(1)} mi straight line)</dd>
  <dt>Population ${z.yr}</dt><dd>${fmt(z.pop)}</dd><dt>Population 2010</dt><dd>${fmt(z.pop10)}</dd><dt>Growth</dt><dd>${pct(z.g)}</dd>
  <dt>Median household income</dt><dd>${usd(z.mhi)}</dd><dt>Income after housing</dt><dd>${usd(z.left)} (rough)</dd><dt>Median home value</dt><dd>${usd(z.hv)}</dd><dt>Median age</dt><dd>${z.age??'n/a'}</dd>
  <dt>Opportunity score</dt><dd>${fmt(z.score)} / 100</dd><dt>Halls within 10 mi</dt><dd>${z.h10}</dd></dl>
  <b>Nearest pool halls</b><br>${near.map(([d,h])=>`${esc(h.n)} · ${d.toFixed(1)} mi`).join('<br>')}
  <div style="margin-top:6px"><a href="https://www.city-data.com/zips/${esc(z.z)}.html" target="_blank" rel="noopener">city-data profile</a></div></div>`}
function venuePop(v){return `<div class="pop"><h3>${esc(v.n)}</h3><div style="color:#59625c">${v.k==='hall'?'Pool hall / billiards room':'Bar or venue with pool tables'}</div><dl>
  <dt>Address</dt><dd>${esc(v.a)}</dd><dt>Years open</dt><dd>${esc(v.y)}</dd><dt>Details</dt><dd>${esc(v.d)}</dd><dt>From St. Augustine</dt><dd>${v.mi} mi</dd>
  <dt>Pin</dt><dd>${v.x?'Exact address':'ZIP code center (approximate)'}</dd></dl><a href="${esc(v.u)}" target="_blank" rel="noopener">ChalkySticks listing</a></div>`}
function dist(a,b,c,e){const R=3958.8,r=Math.PI/180,dp=(c-a)*r,dl=(e-b)*r;return 2*R*Math.asin(Math.sqrt(Math.sin(dp/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin(dl/2)**2))}

function drawZips(){
  zipLayer.clearLayers();circles=[];
  const order=[...D.zips].sort((a,b)=>b.pop-a.pop);
  for(const z of order){
    const c=L.circleMarker([z.lat,z.lon],{radius:rad(z),color:'#ffffff',weight:1.2,fillColor:colorFor(z),fillOpacity:inReach(z)?.8:.15,opacity:inReach(z)?1:.3,keyboard:true});
    c.bindTooltip(()=>zipTip(z),{className:'tip',sticky:true});c.bindPopup(()=>zipPop(z),{maxWidth:300});c.addTo(zipLayer);circles.push([z,c]);
  }
}
const rad=z=>Math.max(3,Math.sqrt(z.pop)/15*Math.pow(2,(map.getZoom()-9)*.55));
function drawLegend(){
  const m=MODES[mode];
  document.getElementById('legend').innerHTML=`<div class="ramp" style="background:linear-gradient(90deg,${m.stops.join(',')})"></div><div class="ends"><span>${esc(m.lo)}</span><span>${esc(m.hi)}</span></div>Circle size = 2024 population. Gray = no figure.${mode==='opp'?' Scores follow the weights below.':''}`;
  document.querySelectorAll('#modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));
}
function setMode(m){mode=m;for(const [z,c] of circles)c.setStyle({fillColor:colorFor(z)});drawLegend()}

function drawRank(){
  const mp=+document.getElementById('minPop').value;
  const top=[...D.zips].filter(z=>z.pop>=mp&&inReach(z)).sort((a,b)=>b.score-a.score).slice(0,12);
  document.getElementById('rank').innerHTML=top.map((z,i)=>`<li><button data-z="${esc(z.z)}"><span class="n">${i+1}</span><span class="t">${esc(z.city)} ${esc(z.z)}<span class="s">${fmt(z.pop)} people · ${pct(z.g)} · income ${usd(z.mhi)} · homes ${usd(z.hv)} · ${z.hd.toFixed(1)} mi to ${esc(z.hn)} · ~${z.ct} min from home</span></span><span class="sc">${z.score}</span></button></li>`).join('');
}
function drawKpis(){
  const Z=D.zips,g=Z.filter(z=>z.g!=null),p24=g.reduce((s,z)=>s+z.pop,0),p10=g.reduce((s,z)=>s+z.pop10,0);
  const halls=D.venues.filter(v=>v.k==='hall').length,far=Z.filter(z=>z.hd>10).reduce((s,z)=>s+z.pop,0);
  const K=[[fmt(Z.reduce((s,z)=>s+z.pop,0)),'people in 99 ZIPs within 60 mi'],[pct((p24/p10-1)*100),'population growth, 2010–2024'],[halls,'pool halls within 100 mi'],[fmt(far),'people more than 10 mi from a hall']];
  document.getElementById('kpis').innerHTML=K.map(k=>`<div class="kpi"><b>${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join('');
}
function drawRings(){ringLayer.clearLayers();if(!document.getElementById('showRings').checked)return;const mi=+document.getElementById('ringMi').value;for(const v of D.venues)if(v.k==='hall')L.circle([v.lat,v.lon],{radius:mi*1609.34,className:'ring',interactive:false}).addTo(ringLayer)}


const CORRIDORS=[
 {id:'sr16',name:'SR-16: I-95 to US-1',zip:'32084',pts:[[29.9208,-81.4163],[29.9185,-81.3950],[29.9172,-81.3700],[29.9161,-81.3404]],
  why:'About 4 miles from downtown, inside 32084. Median homes about $381k, roughly 30% below World Golf Village (32092, about $542k) just west on SR-16. Draws I-95 traffic and both WGV and downtown.'},
 {id:'us1n',name:'US-1 North: SR-16 to Palencia',zip:'32095',pts:[[29.9161,-81.3404],[29.9420,-81.3480],[29.9680,-81.3521],[29.9920,-81.3720],[30.0139,-81.3903]],
  why:'Runs up to Palencia Village (32095: +206% growth, about $142k income) and sits between 32095 and 32092. The nearest hall is about 13 miles from the 32095 center and about 16 from 32092.'}];
const miBetween=(a,b)=>{const R=3958.8,r=Math.PI/180,dl=(b[0]-a[0])*r,dn=(b[1]-a[1])*r,x=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
function densify(pts){const o=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];for(let t=0;t<1;t+=.05)o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}o.push(pts[pts.length-1]);return o}
const distTo=(line,p)=>Math.min(...line.map(q=>miBetween(q,p)));
function corrStats(c){
  const line=densify(c.pts),R=10;let pop=0,pop10=0,inc=0,incW=0,hv=0,hvW=0;const zs=[];
  for(const z of D.zips){if(z.pop==null)continue;const d=distTo(line,[z.lat,z.lon]);if(d>R)continue;zs.push(z);pop+=z.pop;
    if(z.pop10!=null){pop10+=z.pop10}if(z.mhi!=null){inc+=z.mhi*z.pop;incW+=z.pop}if(z.hv!=null){hv+=z.hv*z.pop;hvW+=z.pop}}
  const grow10=D.zips.filter(z=>zs.includes(z)&&z.pop10!=null),gp=grow10.reduce((s,z)=>s+z.pop,0),g10=grow10.reduce((s,z)=>s+z.pop10,0);
  const halls=D.venues.filter(v=>v.k==='hall').map(v=>({v,d:distTo(line,[v.lat,v.lon])})).sort((a,b)=>a.d-b.d);
  const len=c.pts.slice(1).reduce((s,p,i)=>s+miBetween(c.pts[i],p),0);
  const hEnd=q=>Math.min(...D.venues.filter(v=>v.k==='hall').map(v=>miBetween(q,[v.lat,v.lon])));
  const ct0=cmMin(miBetween([HOME.lat,HOME.lon],c.pts[0])),ct1=cmMin(miBetween([HOME.lat,HOME.lon],c.pts[c.pts.length-1]));
  return {ct0,ct1,e0:hEnd(c.pts[0]),e1:hEnd(c.pts[c.pts.length-1]),pop,g:g10?gp/g10-1:null,inc:incW?inc/incW:null,hv:hvW?hv/hvW:null,zs:zs.sort((a,b)=>b.pop-a.pop),halls:halls.slice(0,2),len,home:D.zips.find(z=>z.z===c.zip)};
}
function corrPop(c,st){return `<div class="pop"><h3 style="margin:0 0 4px">${esc(c.name)}</h3><p style="margin:0 0 6px">${esc(c.why)}</p>
 <p style="margin:0 0 6px"><b>Within 10 miles</b> (${st.zs.length} ZIPs): ${fmt(st.pop)} people · ${st.g==null?'n/a':'+'+Math.round(st.g*100)+'%'} growth since 2010 (ZIPs with 2010 data) · avg income ${usd(st.inc)} · avg home ${usd(st.hv)}</p>
 <p style="margin:0 0 6px"><b>Nearest halls to any point on it:</b> ${st.halls.map(h=>esc(h.v.n)+' '+h.d.toFixed(1)+' mi').join(' · ')}. Commute from Butler Beach: about ${Math.min(st.ct0,st.ct1)} to ${Math.max(st.ct0,st.ct1)} min. Ends: ${st.e0.toFixed(1)} mi and ${st.e1.toFixed(1)} mi from the closest hall.</p>
 <p style="margin:0;color:#59625c;font-size:12px">ZIPs: ${st.zs.map(z=>esc(z.city)+' '+esc(z.z)).join(', ')}. About ${st.len.toFixed(1)} miles long. Line is approximate.</p></div>`}
let corrLayer;
function drawCorridors(){
  corrLayer=L.layerGroup();const cards=[];
  for(const c of CORRIDORS){const st=corrStats(c);c.st=st;
    L.polyline(c.pts,{className:'corr-halo',interactive:false}).addTo(corrLayer);
    const pl=L.polyline(c.pts,{className:'corr'}).bindTooltip(`<b>${esc(c.name)}</b> · ${fmt(st.pop)} people within 10 mi · nearest hall ${st.halls[0].d.toFixed(1)} mi`,{className:'tip',sticky:true}).bindPopup(corrPop(c,st),{maxWidth:360}).addTo(corrLayer);c.pl=pl;
    const mid=c.pts[Math.floor(c.pts.length/2)];
    L.marker(mid,{icon:L.divIcon({className:'',html:'',iconSize:[0,0]}),interactive:false}).bindTooltip(c.id==='sr16'?'SR-16':'US-1 N',{permanent:true,direction:c.id==='sr16'?'bottom':'left',className:'corrlab',offset:c.id==='sr16'?[0,6]:[-8,0]}).addTo(corrLayer);
    cards.push(`<button type="button" class="ccard" data-c="${c.id}" style="all:unset;cursor:pointer;display:block;border-left:5px solid #d9480f;padding:6px 0 6px 10px;margin:8px 0"><b>${esc(c.name)}</b><span class="note">${fmt(st.pop)} people within 10 mi · ${st.g==null?'n/a':'+'+Math.round(st.g*100)+'%'} growth · income ${usd(st.inc)} · homes ${usd(st.hv)} · nearest hall ${st.halls[0].d.toFixed(1)} mi (${esc(st.halls[0].v.n)}); ${c.id==='sr16'?'I-95 end':'Palencia end'} is ${(c.id==='sr16'?st.e0:st.e1).toFixed(1)} mi from any hall · about ${Math.min(st.ct0,st.ct1)} to ${Math.max(st.ct0,st.ct1)} min from home</span></button>`);
  }
  corrLayer.addTo(map);
  const cc=document.getElementById('corrCards');cc.innerHTML=cards.join('');
  cc.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=CORRIDORS.find(x=>x.id===b.dataset.c);if(!corrLayer._map)corrLayer.addTo(map),document.getElementById('showCorr').checked=true;map.flyToBounds(c.pl.getBounds().pad(.8),{duration:.6});setTimeout(()=>c.pl.openPopup(),700)});
  document.getElementById('showCorr').addEventListener('change',e=>e.target.checked?corrLayer.addTo(map):map.removeLayer(corrLayer));
}
const TOWNS=[['St. Augustine',29.895,-81.314],['Jacksonville',30.332,-81.656],['Palm Coast',29.585,-81.208],['Bunnell',29.466,-81.258],['Daytona Beach',29.211,-81.023],['Palatka',29.648,-81.637],['Gainesville',29.652,-82.325],['Ocala',29.187,-82.14],['DeLand',29.028,-81.303],['Fernandina Beach',30.67,-81.46],['Orange Park',30.166,-81.706],['Ponte Vedra',30.239,-81.385],['Green Cove Springs',29.992,-81.678],['Lake City',30.19,-82.64],['Kingsland',30.8,-81.69],['Sanford',28.8,-81.27],['St. Johns',30.08,-81.55],['World Golf Village',29.97,-81.47],['Nocatee',30.11,-81.42]];

Promise.resolve(window.MAP_DATA).then(d=>{if(!d)throw new Error('data.js did not load');
  D=d;for(const z of D.zips)z.left=(z.mhi!=null&&z.hv!=null)?z.mhi-0.079*z.hv:null;
  for(const z of D.zips){z.cm=dist(HOME.lat,HOME.lon,z.lat,z.lon);z.ct=cmMin(z.cm)}drawSliders();scoreAll(D.zips);
  map=L.map('map',{zoomControl:true,attributionControl:false,preferCanvas:false}).setView([29.9,-81.4],9);
  map.fitBounds(L.latLng(D.center).toBounds(2*62*1609.34));
  L.geoJSON(D.counties,{style:f=>({className:'cty'+(f.properties.st==='13'?' ga':'')}),interactive:false}).addTo(map);
  L.geoJSON(D.roads,{style:f=>({className:f.properties.t==='i'?'rd-i':'rd-s'}),interactive:false}).addTo(map);
  for(const mi of [60,100]){L.circle(D.center,{radius:mi*1609.34,className:'ring',interactive:false}).addTo(map);
    L.marker([D.center[0]+mi/69.05,D.center[1]],{icon:L.divIcon({className:'',html:'',iconSize:[0,0]}),interactive:false}).bindTooltip(mi+' mi from St. Augustine',{permanent:true,direction:'top',className:'town'}).addTo(map)}
  zipLayer=L.layerGroup().addTo(map);ringLayer=L.layerGroup().addTo(map);barLayer=L.layerGroup().addTo(map);hallLayer=L.layerGroup().addTo(map);
  for(const t of TOWNS)L.marker([t[1],t[2]],{icon:L.divIcon({className:'',html:'',iconSize:[0,0]}),interactive:false}).bindTooltip(t[0],{permanent:true,direction:'right',className:'town',offset:[4,0]}).addTo(map);
  drawZips();drawCorridors();
  const cmLayer=L.layerGroup();for(const m of [15,30]){const r=m/60*MPH/ROAD;L.circle([HOME.lat,HOME.lon],{radius:r*1609.34,className:'cmring',interactive:false}).addTo(cmLayer);
    L.marker([HOME.lat+r/69.05,HOME.lon],{icon:L.divIcon({className:'',html:'',iconSize:[0,0]}),interactive:false}).bindTooltip(m+' min from home',{permanent:true,direction:'top',className:'town cmlab'}).addTo(cmLayer)}
  cmLayer.addTo(map);
  L.marker([HOME.lat,HOME.lon],{icon:L.divIcon({className:'',html:'<div class="home">&#8962;</div>',iconSize:[26,26],iconAnchor:[13,13]}),zIndexOffset:2000,title:'Home: Butler Beach'}).bindTooltip('<b>Home</b> · Butler Beach (commute times are measured from here)',{className:'tip',direction:'top',offset:[0,-12]}).addTo(map);
  document.getElementById('showCm').addEventListener('change',e=>e.target.checked?cmLayer.addTo(map):map.removeLayer(cmLayer));
  document.getElementById('maxCm').addEventListener('change',()=>{drawZips();drawRank()});
  map.on('zoomend',()=>{for(const [z,c] of circles)c.setRadius(rad(z))});
  for(const v of D.venues){
    const icon=v.k==='hall'?L.divIcon({className:'',html:`<div class="pin${v.mi>60?' far':''}"><i></i><b>8</b></div>`,iconSize:[26,34],iconAnchor:[12,30],popupAnchor:[0,-28]}):L.divIcon({className:'',html:'<div class="bar"></div>',iconSize:[10,10],iconAnchor:[5,5]});
    const m=L.marker([v.lat,v.lon],{icon,title:v.n,keyboard:true,zIndexOffset:v.k==='hall'?1000:0});
    m.bindTooltip(`<b>${esc(v.n)}</b> · ${esc(v.a)}<br>${esc(v.d)} · Years open: ${esc(v.y)}`,{className:'tip',direction:'top',offset:[0,-26]});
    m.bindPopup(venuePop(v),{maxWidth:300});m.addTo(v.k==='hall'?hallLayer:barLayer);
  }
  document.getElementById('modes').innerHTML=Object.entries(MODES).map(([k,m])=>`<button type="button" data-m="${k}" aria-pressed="false">${esc(m.label)}</button>`).join('');
  document.getElementById('modes').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.m)});
  document.getElementById('showBars').addEventListener('change',e=>e.target.checked?barLayer.addTo(map):map.removeLayer(barLayer));
  document.getElementById('showRings').addEventListener('change',drawRings);document.getElementById('ringMi').addEventListener('change',drawRings);
  document.getElementById('rank').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const hit=circles.find(([z])=>z.z===b.dataset.z);if(hit){map.flyTo(hit[1].getLatLng(),11,{duration:.6});hit[1].openPopup()}});
  document.getElementById('sliders').addEventListener('input',e=>{const i=+e.target.id.slice(1);if(e.target.type==='range'){W[i]=+e.target.value;rescore()}});
  document.getElementById('presets').addEventListener('click',e=>{const b=e.target.closest('button');if(b){W=[...PRESETS[b.dataset.p]];rescore()}});
  document.getElementById('minPop').addEventListener('change',drawRank);
  drawLegend();drawRank();drawKpis();
  new ResizeObserver(()=>map.invalidateSize()).observe(document.getElementById('map'));
}).catch(err=>{document.getElementById('map').innerHTML='<p style="padding:20px">The map data could not load. Reload the page to try again.</p>';console.error(err)});
}
