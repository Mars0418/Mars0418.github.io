'use strict';

const $=id=>document.getElementById(id);
const byCity=id=>CITIES.find(c=>c.id===id);
const byPoi=id=>POIS.find(p=>p.id===id);
const byRestaurant=id=>RESTAURANTS.find(r=>r.id===id);
const cityPOIs=id=>POIS.filter(p=>p.city===id);
const byDay=date=>DAYS.find(d=>d.date===Number(date));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2 5.6-5.6 2 2-5.6 5.6-2Z"/>',
  heart:'<path d="M20.8 8.7c0 4.8-8.8 9.8-8.8 9.8s-8.8-5-8.8-9.8a4.5 4.5 0 0 1 8.8-1.5 4.5 4.5 0 0 1 8.8 1.5Z"/>',
  pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  'arrow-down':'<path d="M12 5v14m-5-5 5 5 5-5"/>',
  left:'<path d="m14 6-6 6 6 6"/>',right:'<path d="m10 6 6 6-6 6"/>',
  cube:'<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9v9m8-13.5-8 4.5-8-4.5"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',target:'<circle cx="12" cy="12" r="7"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/><circle cx="12" cy="12" r="1"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',
  book:'<path d="M4 4h12a3 3 0 0 1 3 3v13H6a2 2 0 0 1-2-2V4Zm0 14a2 2 0 0 1 2-2h13M8 8h7"/>',
  bed:'<path d="M4 5v14m16 0v-9H4m0 6h16m-12-6V7h7v3"/>',
  external:'<path d="M13 4h7v7m-8 1 8-8m-2 10v6H4V6h6"/>',
  weather:'<path d="M8 16a4 4 0 1 1 .1-8 5 5 0 0 1 9.5 2 3 3 0 1 1 .4 6H8Z"/>',
};
const icon=name=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]??''}</svg>`;
for(const node of document.querySelectorAll('[data-icon]'))node.innerHTML=icon(node.dataset.icon);
for(const node of document.querySelectorAll('[data-icon-left]'))node.insertAdjacentHTML('afterbegin',icon(node.dataset.iconLeft));

function stored(key,fallback){
  try{return JSON.parse(localStorage.getItem('italia-winter-'+key))??fallback;}catch{return fallback;}
}
function cache(key,value){
  try{localStorage.setItem('italia-winter-'+key,JSON.stringify(value));}catch{}
}
const state={
  day:21,city:null,filter:'全部',query:'',all:false,guide:'天气与穿衣',guideCity:'rome',weatherMode:'recent',
  saved:new Set(stored('saved',[])),pack:new Set(stored('pack',[])),detail:null,
};
const precip={rome:31,vatican:31,florence:33,bologna:27,milan:19};
let toastTimer;
function toast(message){
  clearTimeout(toastTimer);$('toast').hidden=false;$('toast').textContent=message;
  toastTimer=setTimeout(()=>$('toast').hidden=true,2200);
}
const button=(label,attrs='',style='outline')=>`<button class="button ${style}" type="button" ${attrs}>${label}</button>`;
const safeLink=(url,text,cls='source-link')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)} ${icon('external')}</a>`;
const sourceLink=id=>SOURCES[id]?safeLink(SOURCES[id][1],SOURCES[id][0]):'';
const osmPlace=(lat,lon)=>`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}`;
const photo=(id,alt='',cls='')=>`<img class="${cls}" src="assets/${id}.jpg" alt="${esc(alt)}" loading="lazy" decoding="async">`;
function foodCredit(id){
  const credit=typeof FOOD_CREDITS!=='undefined'?FOOD_CREDITS.find(c=>c.id===id):null;
  return credit?`<p class="food-credit">${safeLink(credit.url,'菜品照片')} · ${esc(credit.artist)} · ${credit.licenseUrl?safeLink(credit.licenseUrl,credit.license):esc(credit.license)}</p>`:'';
}
const photoAttribution='图源：团程 PDF';
const fromPoi=id=>DAYS.filter(d=>d.slots.some(s=>s[2].includes(id)));
const heartButton=(id,text=false)=>`<button type="button" class="${text?'button outline ':''}heart" data-heart="${id}" aria-pressed="${state.saved.has(id)}" aria-label="${state.saved.has(id)?'取消收藏':'收藏'} ${esc(byPoi(id)?.name??byRestaurant(id)?.name??byCity(id)?.name??'')}">${icon('heart')}${text?' 收藏':''}</button>`;
const refCity=day=>day.cities.at(-1)??'milan';
const displayCity=day=>day.date===22?'vatican':refCity(day);
const normalizedType=item=>['古迹','教堂','街区'].includes(item.type)?'景点':item.type;
const types=['全部','景点','美术馆','大学','餐馆','收藏'];
const googleMaps=(lat,lon,name='')=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name?`${name}, ${lat},${lon}`:`${lat},${lon}`)}`;
const googleStreet=(lat,lon)=>`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lon}`;
const googleEarth=(lat,lon,name='地点')=>`https://earth.google.com/web/search/${encodeURIComponent(`${name}, ${lat},${lon}`)}/`;
const placeLinks=(item,compact=false)=>{
  if(!item)return '';
  const [lat,lon]=item.coord||[],hasCoord=Number.isFinite(lat)&&Number.isFinite(lon);
  const cls=compact?'small-card-link':'button outline';
  const restaurant=item.type==='餐馆';
  const site=item.menu||item.official||(restaurant?null:SIGHT_DETAILS.ticketSources[item.id]||SOURCES[item.source]?.[1]);
  const maps=item.link||(hasCoord?googleMaps(lat,lon,item.name):`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name+' '+(item.local||''))}`);
  const earth=hasCoord?googleEarth(lat,lon,item.name):`https://earth.google.com/web/search/${encodeURIComponent(`${item.name}, ${item.local||''}`)}/`;
  const siteLabel=restaurant?(item.menu?'菜单':'店铺网站 / 菜单'):'地点网站';
  return `<span class="place-links">${safeLink(maps,'Google Maps',cls)}${hasCoord?safeLink(googleStreet(lat,lon),'街景',cls):'<span class="muted-link">街景待确认地址</span>'}${safeLink(earth,'Google Earth',cls)}${site?safeLink(site,siteLabel,cls):`<span class="muted-link">${restaurant?'菜单':'网站'}待核实</span>`}</span>`;
};
const NEIGHBORHOODS={
  rome:[['古罗马广场区',41.8925,12.4872],['特拉斯提弗列区',41.8892,12.4690],['纳沃纳—万神庙区',41.8988,12.4746],['泰斯塔乔区',41.8782,12.4760],['普拉蒂区',41.9065,12.4560]],
  vatican:[['梵蒂冈博物馆区',41.9066,12.4538],['普拉蒂区',41.9065,12.4560],['圣彼得广场区',41.9022,12.4539]],
  florence:[['圣洛伦佐区',43.7754,11.2541],['领主广场—大教堂区',43.7712,11.2557],['圣十字区',43.7686,11.2626],['圣神区',43.7680,11.2467],['阿尔诺河—奥尔特拉诺',43.7669,11.2504]],
  bologna:[['大学区',44.4968,11.3502],['四方市场区',44.4937,11.3434],['马焦雷广场区',44.4938,11.3430],['普拉特洛街区',44.4932,11.3315]],
  milan:[['大教堂—布雷拉中心区',45.4650,9.1905],['布雷拉艺术区',45.4722,9.1887],['新门—伊索拉区',45.4853,9.1929],['唐人街—萨尔皮区',45.4807,9.1782],['纳维利运河区',45.4515,9.1710],['中央车站区',45.4851,9.2041]],
};
const neighborhoodFor=id=>NEIGHBORHOODS[id]||[];

function renderDay(){
  const d=byDay(state.day), id=displayCity(d), c=byCity(id);
  const nm=d.cities.length?d.cities.map(x=>byCity(x).name).join(' · '):'北京';
  $('journey-dates').innerHTML=DAYS.map(day=>`<button type="button" class="day-button" data-day="${day.date}" aria-pressed="${day.date===d.date}" aria-label="1 月 ${day.date} 日，${esc(day.title)}"><b>01.${day.date}</b><small>${day.cities.length?byCity(displayCity(day)).name:'北京'} · 周${day.week}</small></button>`).join('');
  $('day-panel').innerHTML=`
    <div class="day-cover" style="background-image:url('assets/${id}.jpg')"><p class="eyebrow">DAY ${String(d.date-19).padStart(2,'0')} / ${esc(nm)}</p></div>
    <div class="day-body">
      <p class="eyebrow kicker">1 月 ${d.date} 日 · 周${d.week}</p>
      <h3>${esc(d.title)}</h3>
      <p class="day-stay">${icon('bed')} ${esc(d.stay)} <span>· 团程 P${d.page}</span></p>
      <div class="day-list">${d.slots.map(([time,description,ids])=>`<div class="slot"><time>${esc(time)}</time><div><p>${esc(description)}</p>${ids.length?`<div class="slot-links">${ids.map(p=>`<button type="button" class="small-link" data-poi="${p}">${esc(byPoi(p).name)}</button>`).join('')}</div>`:''}</div></div>`).join('')}</div>
    </div>
    <div class="day-actions">
      ${d.date>20?button(icon('left'),'data-day="'+(d.date-1)+'" aria-label="上一天"'):''}
      ${d.cities.length?button(icon('pin')+' '+c.name+'点位','data-focus-city="'+c.id+'"') : ''}
      ${d.cities.length?button(icon('weather')+' 天气','data-guide-city="'+c.id+'" data-topic="天气与穿衣"') : ''}
      ${d.date<30?button(icon('right'),'data-day="'+(d.date+1)+'" aria-label="下一天"','outline next'):''}
    </div>`;
}

function setDay(date,scroll=false,restoreFocus=false){
  const d=byDay(date);if(!d)return;
  state.day=d.date;renderDay();
  if(mapState.focused&&!d.cities.includes(mapState.focused)){
    if(d.cities.length)mapFocus(displayCity(d));
    else resetMap();
  }else renderMap();
  if(restoreFocus){
    const target=$('journey-dates').querySelector('[aria-pressed=true]');
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
  }
  if(scroll){switchView('journey');requestAnimationFrame(()=>$('journey').scrollIntoView({block:'start',behavior:'instant'}));}
}

function renderCities(){
  $('city-cards').innerHTML=CITIES.map(c=>`<article class="city-tile"><button type="button" class="city-card" data-city="${c.id}" aria-pressed="${state.city===c.id}" aria-label="筛选${c.name}景点">${photo(c.id,'')}<span><strong>${c.name}</strong><em>${c.local}</em><small>${c.stay}</small></span></button>${placeLinks(c,true)}</article>`).join('');
}
const sightImage=p=>SIGHT_DETAILS.images[p.id]||p.photo||byCity(p.city).id;
const sightTicket=p=>SIGHT_DETAILS.prices[p.id]||'票价待确认';
const sightGuide=p=>SIGHT_DETAILS.placeGuides[p.id]||SIGHT_DETAILS.guides[p.city];
const sightPhotoLabel=p=>SIGHT_DETAILS.images[p.id]||p.photo?'地点照片':'城市风貌 · 非该地点实拍';
const sightCredit=p=>SIGHT_DETAILS.credits[p.id]?safeLink(SIGHT_DETAILS.credits[p.id].url,'照片来源与许可','small-card-link'):'';
function renderPlaceCard(p){
  const food=p.type==='餐馆';
  const fields=food?`<p><b>口味</b> ${esc(p.taste)}</p><p><b>等位预留</b> ${esc(p.wait)}</p>`:`<p class="place-highlights"><b>看点</b> ${esc(SIGHT_DETAILS.highlights[p.id]||p.desc)}</p>`;
  return `<article class="restaurant-card place-card" data-place-id="${p.id}" data-place-kind="${food?'restaurant':'sight'}">
    <button type="button" class="restaurant-open" data-poi="${p.id}">${photo(food?p.image:sightImage(p),food?p.dish:p.name)}<span class="restaurant-category">${byCity(p.city).name} · ${food?'菜品示意':normalizedType(p)}</span><strong>${esc(p.name)}</strong><small>${esc(p.local)}</small></button>
    <div class="restaurant-card-body"><p class="restaurant-price">${food?'预算 '+esc(p.price):'门票 '+esc(sightTicket(p))}</p>${fields}<p class="restaurant-note">${food?esc(p.note):esc(p.tip)}</p>${food?'<p class="estimate-note">预算及等位均为规划估计，非实时信息。</p>':''}<div class="restaurant-card-actions">${button('详情','data-poi="'+p.id+'"')}${heartButton(p.id)}</div>${placeLinks(p,true)}${food?'':`<div class="place-reading">${safeLink(sightGuide(p),'游览攻略 · Wikivoyage（英文）','small-card-link')}${sightCredit(p)}</div>`}</div>
  </article>`;
}
function renderSights(){
  const c=byCity(state.city);
  const q=state.query.toLowerCase().trim().normalize('NFD').replace(/\p{Diacritic}/gu,'');
  const items=[...POIS,...RESTAURANTS];
  const allowed=items.filter(p=>(!c||p.city===c.id) && (state.filter==='全部'||(state.filter==='收藏'?state.saved.has(p.id):normalizedType(p)===state.filter)) &&
    (!q||[p.name,p.local,normalizedType(p),byCity(p.city).name,byCity(p.city).local].join(' ').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').includes(q)));
  $('sights-title').hidden=true;
  $('sight-filter').innerHTML=types.map(t=>`<button type="button" data-filter="${t}" aria-pressed="${state.filter===t}">${t}</button>`).join('');
  const shown=(state.all||state.filter==='餐馆')?allowed:allowed.slice(0,9);
  $('sights-grid').innerHTML=shown.length?shown.map(renderPlaceCard).join(''):'<p class="empty">没有符合条件的内容。可以换城市、关键词或筛选条件。</p>';
  $('more-sights-wrap').hidden=allowed.length<=9||state.filter==='餐馆';
  $('more-sights').textContent=state.all?'收起列表':`展开全部 ${allowed.length} 个地点`;
}

const mapHost=$('travel-map');
const mapState={layer:'street',focused:null,poi:null};
mapHost.innerHTML='<div id="street-map" class="street-map"></div><div id="google-map" class="google-map" hidden></div>';
let street=null,streetObjects=null,offlineLayer=null,streetCity=null,googleKey=null,streetLabels=null;
const offlineData=id=>window.OFFLINE_STREETS?.[id==='vatican'?'rome':id];
const roadColors={primary:'#e4cbb0',secondary:'#e7d7bb',tertiary:'#fffdf7',residential:'#fffdf7',pedestrian:'#f3e6d2',water:'#a9cfda',park:'#c8d6b2'};
const roadWeight=k=>['primary','secondary'].includes(k)?5:['tertiary','residential','unclassified','living_street'].includes(k)?3.5:2;
const mapCity=()=>byCity(mapState.focused||displayCity(byDay(state.day)));
const mapItem=()=>byPoi(mapState.poi)||byRestaurant(mapState.poi)||mapCity();
function renderMap(){updateMapLinks();if(mapState.layer==='street')renderStreetMap();else renderGoogleMap();}
function resetMap(){mapState.poi=null;streetCity=null;renderMap();}
function mapZoom(factor){if(mapState.layer==='street'&&street)factor>1?street.zoomIn(1,{animate:false}):street.zoomOut(1,{animate:false});}
function mapFocus(city,poi=null){
  if(!byCity(city))return;
  mapState.focused=city;mapState.poi=poi;renderMap();
  if(mapState.layer==='street'&&street){const item=byPoi(poi)||byRestaurant(poi);if(item?.coord)street.setView(item.coord,17,{animate:false});else street.fitBounds(cityPOIs(city).map(p=>p.coord),{padding:[45,60],maxZoom:15,animate:false});}
}
new ResizeObserver(()=>{if(street&&mapState.layer==='street')street.invalidateSize();}).observe(mapHost);
function updateMapLinks(){
  const item=mapItem(),city=mapCity();
  $('map-links').innerHTML=`<span>${esc(city.name)} · ${mapState.layer==='street'?'离线地图':'Google 在线地图'}</span>${placeLinks(item,true)}<button type="button" class="small-link" data-city-info="${city.id}">城市照片</button>`;
  $('map-tools').hidden=mapState.layer==='google';$('map-city').value=city.id;
  $('map-legend').hidden=mapState.layer!=='street';
  $('map-legend').innerHTML='<span class="legend-dot sight-dot"></span> 景点 <span class="legend-dot"></span> 餐馆 · 城区离线摘录';
}
function renderStreetLabels(){
  if(!streetLabels||!streetCity)return;
  streetLabels.clearLayers();const data=offlineData(streetCity),bounds=street.getBounds(),zoom=street.getZoom(),used=[],seen=new Set();
  function add(name,coord,area=false){
    if(!bounds.contains(coord))return;
    const pos=street.latLngToContainerPoint(coord),width=area?Math.min(200,name.length*7):Math.min(170,name.length*5.5);
    const rect={x:pos.x-width/2,y:pos.y-10,w:width,h:area?26:18};
    if(used.some(b=>rect.x<b.x+b.w+6&&rect.x+rect.w+6>b.x&&rect.y<b.y+b.h+6&&rect.y+rect.h+6>b.y))return;
    used.push(rect);L.marker(coord,{interactive:false,icon:L.divIcon({className:area?'street-neighborhood-name':'street-road-name',html:esc(name),iconSize:[width,area?26:18],iconAnchor:[width/2,10]})}).addTo(streetLabels);
  }
  for(const [name,lat,lon] of neighborhoodFor(streetCity))add(name,[lat,lon],true);
  const order={primary:0,secondary:1,tertiary:2,residential:3,pedestrian:4};
  const roads=(data?.features||[]).filter(f=>f.n&&f.p?.length).sort((a,b)=>(order[a.k]??8)-(order[b.k]??8)||b.p.length-a.p.length);
  for(const f of roads){if(seen.has(f.n)||used.length>90)continue;if(zoom<16&&!['primary','secondary','tertiary','pedestrian'].includes(f.k))continue;const p=f.p.find(p=>bounds.contains(p));if(!p)continue;seen.add(f.n);add(f.n,p);}
}
function renderStreetMap(){
  if(!window.L){$('map-status').textContent='离线地图组件未加载，请刷新或使用 Google 地图。';$('map-status').hidden=false;return;}
  const c=mapCity(),data=offlineData(c.id);
  if(!street){
    street=L.map('street-map',{zoomControl:false,scrollWheelZoom:false,touchZoom:true,doubleClickZoom:true,dragging:true,zoomSnap:.5,preferCanvas:true,minZoom:12,maxZoom:19});
    // Chromium represents trackpad pinch as Ctrl+wheel; keep the gesture inside the map.
    let pinchDelta=0,pinchTimer;
    street.getContainer().addEventListener('wheel',e=>{
      if(!e.ctrlKey)return;
      e.preventDefault();e.stopPropagation();
      pinchDelta-=e.deltaY;clearTimeout(pinchTimer);
      if(Math.abs(pinchDelta)>=20){
        const steps=Math.trunc(pinchDelta/20);pinchDelta-=steps*20;
        street.setZoomAround(street.mouseEventToContainerPoint(e),street.getZoom()+steps*.5,{animate:false});
      }
      pinchTimer=setTimeout(()=>{pinchDelta=0;},200);
    },{passive:false});
    street.attributionControl.setPrefix('');
    street.attributionControl.addAttribution('离线数据 © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> · ODbL');
    streetObjects=L.layerGroup().addTo(street);streetLabels=L.layerGroup().addTo(street);street.on('moveend zoomend',renderStreetLabels);
  }
  street.stop();street.invalidateSize();
  if(streetCity!==c.id){
    if(offlineLayer)street.removeLayer(offlineLayer);
    offlineLayer=L.layerGroup().addTo(street);const groups={};
    for(const f of data?.features||[])(groups[f.k]??=[]).push(f.p);
    for(const [k,lines] of Object.entries(groups).sort(([a],[b])=>Number(!['water','park'].includes(a))-Number(!['water','park'].includes(b)))){
      const options={color:roadColors[k]||'#fffdf7',weight:roadWeight(k),opacity:1,interactive:false};
      (['park','water'].includes(k)?L.polygon(lines,{...options,fillOpacity:.65}):L.polyline(lines,options)).addTo(offlineLayer);
    }
    streetCity=c.id;street.fitBounds(cityPOIs(c.id).map(p=>p.coord),{padding:[60,65],maxZoom:15,animate:false});
  }
  renderStreetLabels();
  streetObjects.clearLayers();
  for(const p of [...cityPOIs(c.id),...RESTAURANTS.filter(r=>r.city===c.id&&r.coord)]){
    const food=p.type==='餐馆';
    L.marker(p.coord,{title:p.name,alt:p.name,icon:L.divIcon({className:'street-icon'+(food?' restaurant-pin':''),html:food?'餐':'',iconSize:food?[22,22]:[14,14]})}).bindTooltip(p.name).on('click',()=>openDetail(p.id)).addTo(streetObjects);
  }
  $('map-status').hidden=Boolean(data?.features.length);
  if(!data?.features.length)$('map-status').textContent='这个城市的离线道路尚未收录，可切换 Google 地图。';
}
function renderGoogleMap(){
  const item=mapItem(),key=item.coord?item.coord.join(','):item.name+' '+(item.local||'');if(key===googleKey)return;
  googleKey=key;
  const url='https://maps.google.com/maps?'+new URLSearchParams({q:key,z:'15',output:'embed',hl:'zh-CN'});
  $('google-map').innerHTML=`<iframe title="${esc(mapCity().name)} Google 在线地图" src="${esc(url)}" loading="eager" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><p class="google-map-note">需要联网；如加载受限，可切换「离线地图」或使用下方 Google Maps 链接。</p>`;
}
function setMapLayer(layer,note=''){
  mapState.layer=layer;$('street-map').hidden=layer!=='street';$('google-map').hidden=layer!=='google';
  for(const [id,name] of [['street-layer','street'],['google-layer','google']])$(id).setAttribute('aria-pressed',layer===name);
  $('map-status').hidden=!note;$('map-status').textContent=note;
  renderMap();
}

const topics=['天气与穿衣','当地美食','团队交通','打包清单'];
const packItems=['挡风外套或羽绒服','保暖内层和中层','防滑步行鞋','小伞或防水外层','围巾和手套','护照与当日集合信息','适配转换插头'];
const forecastCache=new Map();
for(const c of CITIES){const previous=stored('weather-'+c.id,null);if(previous?.rows?.length)forecastCache.set(c.id,{...previous,attempted:false});}
const weatherText=code=>!Number.isFinite(code)?'暂无天气状况':code===0?'晴':code<=3?'多云':code<=48?'雾':code<=57?'毛毛雨':code<=67?'雨':code<=77?'雪':code<=82?'阵雨':code<=86?'阵雪':code>=95?'雷雨':'未知';
const numberText=n=>Number.isFinite(n)?n.toFixed(1):'—';
function forecastIsFresh(f){return f?.hourly?.time?.some(t=>t.startsWith(romeToday()))&&f?.updatedAt&&Date.now()-f.updatedAt<15*60*1000;}
function weatherRows(c,f){const today=romeToday();return (f?.rows||[]).filter(r=>state.weatherMode==='trip'?travelDates(c).includes(r.date):dayDiff(r.date,today)>=0&&dayDiff(r.date,today)<7);}
const travelDates=c=>DAYS.filter(d=>d.cities.includes(c.id)&&d.date!==30).map(d=>`2027-01-${d.date}`);
function romeToday(){
  const f=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'});
  return f.format(new Date());
}
const dayDiff=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/86400000);
function forecastWindow(c){
  const now=romeToday();
  return travelDates(c).filter(d=>dayDiff(d,now)>=0&&dayDiff(d,now)<=15);
}
function todayHours(hourly){
  const day=romeToday();
  return (hourly?.time||[]).map((time,i)=>({time,temp:hourly.temperature_2m?.[i],prob:hourly.precipitation_probability?.[i],mm:hourly.precipitation?.[i]})).filter(r=>r.time.startsWith(day));
}
function hourlyChart(hourly){
  const rows=todayHours(hourly);
  if(rows.length<2)return '<p class="hourly-empty">暂无今天的逐小时数据，联网后可刷新。</p>';
  const temps=rows.map(r=>r.temp).filter(Number.isFinite);
  const hasProb=rows.some(r=>Number.isFinite(r.prob));
  const min=temps.length?Math.floor((Math.min(...temps)-1)/2)*2:0,max=temps.length?Math.ceil((Math.max(...temps)+1)/2)*2:10;
  const x=i=>48+i*600/(rows.length-1),y=v=>166-(v-min)/(max-min)*126,ry=v=>166-v/100*126;
  function line(key,yfn){let gap=true;return rows.map((r,i)=>{if(!Number.isFinite(r[key])){gap=true;return '';}const s=`${gap?'M':'L'}${x(i).toFixed(1)},${yfn(r[key]).toFixed(1)}`;gap=false;return s;}).join(' ');}
  const grid=Array.from({length:5},(_,i)=>{const v=min+(max-min)*i/4,yy=y(v);return `<line class="chart-grid" x1="48" x2="648" y1="${yy}" y2="${yy}"/><text x="37" y="${yy+4}" class="axis-left">${numberText(v)}</text><text x="660" y="${yy+4}" class="axis-right">${hasProb?i*25+'%':'—'}</text>`;}).join('');
  const labels=rows.map((r,i)=>(i%4===0||i===rows.length-1)?`<text x="${x(i)}" y="188">${r.time.slice(11,16)}</text>`:'').join('');
  const points=rows.map((r,i)=>Number.isFinite(r.temp)?`<circle cx="${x(i)}" cy="${y(r.temp)}" r="3" class="temperature-point"><title>${r.time.slice(11,16)} · ${numberText(r.temp)} °C · 降水概率 ${Number.isFinite(r.prob)?r.prob+'%':'暂无'} · 降水量 ${numberText(r.mm)} mm</title></circle>`:'').join('');
  return `<div class="hourly-chart"><p class="chart-caption">今日逐小时变化 · ${romeToday()} · 意大利当地时间</p><div class="chart-legend"><span class="max-key">气温 °C · 左轴</span><span class="rain-key">降水概率 % · 右轴</span></div><svg viewBox="0 0 710 200" role="img" aria-label="今天的逐小时气温和降水概率；完整数值可展开下方表格查看">${grid}<path class="temp-line rain-line" d="${line('prob',ry)}"/><path class="temp-line temp-max" d="${line('temp',y)}"/>${points}${labels}</svg>${!hasProb?'<p class="guide-footnote">接口未提供降水概率；如有降水量，可在逐小时数据中查看。</p>':''}<details class="hourly-details"><summary>查看逐小时数值（含降水量）</summary><div class="hourly-table-wrap"><table><thead><tr><th>当地时间</th><th>气温 °C</th><th>降水概率 %</th><th>降水量 mm</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.time.slice(11,16)}</td><td>${numberText(r.temp)}</td><td>${Number.isFinite(r.prob)?r.prob:'—'}</td><td>${numberText(r.mm)}</td></tr>`).join('')}</tbody></table></div></details></div>`;
}
function clothingAdvice(temp,rain,c,mm){
  const knownTemp=Number.isFinite(temp),knownRain=Number.isFinite(rain),wet=(knownRain&&rain>=40)||(Number.isFinite(mm)&&mm>=.5);
  const items=[];
  if(!knownTemp)items.push('温度尚未取得，先按下方一月参考准备分层衣物，出门前再查询。');
  else if(temp<=3)items.push('羽绒服或厚外套 + 保暖内层；加围巾、手套。');
  else if(temp<=9)items.push('保暖内层 + 羊毛衫 / 抓绒 + 挡风外套。');
  else if(temp<=16)items.push('长袖内层 + 毛衣或轻外套，室内可分层脱穿。');
  else if(temp<=23)items.push('轻薄长袖，早晚备一件薄外套。');
  else items.push('轻薄透气衣物，注意补水、防晒；室内空调处备薄外层。');
  if(wet)items.push('今天有降水可能：带折叠伞或带帽防水外套。');
  else if(knownRain)items.push('目前降水概率较低，可备小伞；出门前再看一次天气。');
  else items.push('降水概率暂无数据，不能判断无雨；备小伞更稳妥。');
  items.push(c.id==='bologna'?'拱廊石板路可能湿滑，穿防滑鞋。':'长时间步行建议舒适、防滑的鞋。');
  return {text:knownTemp?`按当前体感 ${temp.toFixed(1)} °C 搭配，早晚适当增减。`:'当天温度暂不可用，以下仅为准备建议。',items,wet};
}
function renderGuide(){
  const c=byCity(state.guideCity);
  $('guide-city').innerHTML=CITIES.map(city=>`<option value="${city.id}" ${city.id===c.id?'selected':''}>${city.name}</option>`).join('');
  $('guide-city').disabled=state.guide==='打包清单';
  $('guide-tabs').innerHTML=topics.map(t=>`<button type="button" data-topic="${t}" aria-pressed="${state.guide===t}">${t}</button>`).join('');
  const card=(label,title,body,cls='')=>`<article class="guide-card ${cls}"><p class="eyebrow">${label}</p><h3>${title}</h3>${body}</article>`;
  let cards;
  if(state.guide==='天气与穿衣'){
    const f=forecastCache.get(c.id),rows=weatherRows(c,f),dates=forecastWindow(c),trip=state.weatherMode==='trip';
    const current=f?.current;
    const status=f?.status||'正在获取城市天气…';
    const update=f?.updatedAt?new Intl.DateTimeFormat('zh-CN',{timeZone:'Europe/Rome',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).format(new Date(f.updatedAt)):'';
    const today=(f?.rows||[]).find(r=>r.date===romeToday()),hours=todayHours(f?.hourly);
    const probs=hours.map(r=>r.prob).filter(Number.isFinite),amounts=hours.map(r=>r.mm).filter(Number.isFinite);
    const rain=Number.isFinite(today?.rain)?today.rain:probs.length?Math.max(...probs):null;
    const currentIsToday=current?.time?.startsWith(romeToday());
    const feel=currentIsToday?(Number.isFinite(current?.apparent_temperature)?current.apparent_temperature:current?.temperature_2m):null;
    const advice=clothingAdvice(feel,rain,c,amounts.length?amounts.reduce((a,b)=>a+b,0):null);
    cards=[
      `<div class="weather-today">${card(f?.error?'上次天气 · 待刷新':'当前天气',current?`${weatherText(current.weather_code)} · ${c.name}`:c.name,`<div class="current-summary"><div><p class="temperature">${numberText(current?.temperature_2m)} °C</p><p>体感 ${numberText(current?.apparent_temperature)} °C${today?` · 今日 ${numberText(today.min)} ～ ${numberText(today.max)} °C`:''}</p></div>${button(f?.loading?'查询中…':'刷新天气','id="refresh-forecast" '+(f?.loading?'disabled':''))}</div><p>${current?.time?'数据时间 '+esc(current.time.replace('T',' '))+' · 意大利当地时间':'当前天气由 Open-Meteo 提供'}</p><p class="weather-status" role="status">${esc(status)}</p>${hourlyChart(f?.hourly)}`,'weather-current')}
      ${card('今日提示','穿衣与雨具',`<p class="advice-temperature">${Number.isFinite(feel)?numberText(feel)+' °C · 体感':'等待当天数据'}</p><p>${esc(advice.text)}</p><p class="rain-reminder ${advice.wet?'rain-alert':''}">${Number.isFinite(rain)?`今日最高降水概率 ${rain}%`:'今日降水概率待更新'}</p><ul>${advice.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${f?.error?'<p class="guide-footnote">当前显示上次数据，请联网刷新后再决定衣物。</p>':''}`,'weather-clothing-card')}</div>`,
      `<article class="guide-card weather-panel"><div class="weather-heading"><div><p class="eyebrow">OPEN-METEO · 网页内查询</p><h3>${trip?'2027 年行程天气':'近期 7 天预报'}</h3></div><div class="group"><button data-weather-mode="recent" aria-pressed="${!trip}" type="button">近期 7 天</button><button data-weather-mode="trip" aria-pressed="${trip}" type="button">2027 行程</button></div></div>
        ${rows.length?`<div class="forecast-days">${rows.map(r=>`<div class="forecast-day"><time datetime="${r.date}">${r.date.slice(5).replace('-','/')}</time><span>${weatherText(r.code)}</span><strong>${numberText(r.min)}–${numberText(r.max)}°</strong><small>降水概率 ${Number.isFinite(r.rain)?r.rain+'%':'—'}</small></div>`).join('')}</div>`:`<p class="empty">${trip?'行程日期暂无可用预报。':f?.loading?'正在读取近期预报…':'暂未取得预报，请点击刷新重试。'}</p>`}
        <p class="guide-footnote">${update?'获取时间 '+update+' · 意大利当地时间。 ':''}${f?.error&&f?.rows?.length?'联网失败，显示上次保存的数据。 ':''}${sourceLink('forecast')}</p></article>`,
      card('一月气候与穿衣参考',c.name,`<p class="temperature">${c.climate[0].toFixed(1)} ～ ${c.climate[1].toFixed(1)} °C</p><p>1991–2020 年 1 月 20–29 日平均最低 / 最高气温；不能作为 2027 年逐日预报。日降水至少 1 mm 的天数占约 ${precip[c.id]}%。</p><p>${c.clothing}</p><ul><li>外层挡风防水，内层方便穿脱。</li><li>鞋底防滑，备小伞或带帽外套。</li></ul>${sourceLink('climate')}`,'weather-reference')
    ];
  }else if(state.guide==='当地美食'){
    cards=FOODS[c.id].map(food=>card(esc(food.name),esc(food.title),`${photo(food.image,food.title,'guide-food-image')}<p>${esc(food.detail)}</p><ul><li><strong>价位：</strong>${esc(food.price)}</li><li><strong>口味：</strong>${esc(food.taste)}</li><li><strong>适合：</strong>${esc(food.when)}</li></ul>${foodCredit(food.image)}`));
  }else if(state.guide==='团队交通'){
    cards=[
      card(c.name,'参考酒店',`<p><strong>${esc(c.hotel)}</strong></p><p>${esc(c.stay)}。酒店、分房及早餐以团方确认单为准。</p>`),
      card('团体用车','集合与发车',`<p>PDF 列 55 座全程用车，含接送机及城际段。罗马 → 佛罗伦萨 → 博洛尼亚 → 米兰。</p><p>市内按领队安排集合、乘车或步行。场馆分组和集合点以当日通知为准。</p>`),
      card('往返参考','北京 ↔ 意大利',`<p>1/20 CA939 北京 13:25 → 罗马 17:25。</p><p>1/29 CA950 米兰 12:50 起飞，1/30 05:50 抵达北京。</p><p>均为当地时间。航班、航站楼和行李以出票为准。</p>`),
    ];
  }else{
    cards=[card('出发前','随身与衣物',`<div class="pack-list">${packItems.map((t,i)=>`<label><input type="checkbox" data-pack="${i}" ${state.pack.has(i)?'checked':''}>${t}</label>`).join('')}</div>`),
      card('集合当天','和团方核对',`<ul><li>机场、集合时间、联系人。</li><li>行李额度、住宿名单、保险与餐食。</li><li>当天预约场馆和集合点。</li></ul>`) ];
  }
  $('guide-content').innerHTML='<div class="guide-grid">'+cards.join('')+'</div>'+
    (state.guide==='当地美食'?`<p class="guide-footnote">图片来自 Wikimedia Commons；团餐、独立用餐时段与费用以领队安排为准。 ${sourceLink('wikimedia')} ${sourceLink(['rome','vatican'].includes(c.id)?'romeFood':c.id==='bologna'?'bolognaFood':'foodItaly')}</p>`:'')+
    (state.guide==='天气与穿衣'?'<p class="guide-footnote">历史气候按城市附近格点汇总；近期天气由 Open-Meteo 提供。</p>':'');
  if(state.guide==='天气与穿衣'){const f=forecastCache.get(c.id);if(!f?.loading&&!f?.attempted&&!forecastIsFresh(f))void getForecast(c.id);}
}
async function getForecast(cityId=state.guideCity){
  const c=byCity(cityId);if(!c)return;
  const previous=forecastCache.get(c.id);if(previous?.loading)return;
  const params=new URLSearchParams({latitude:c.coord[0],longitude:c.coord[1],forecast_days:'16',timezone:'Europe/Rome',daily:'temperature_2m_min,temperature_2m_max,precipitation_probability_max,weather_code',current:'temperature_2m,apparent_temperature,weather_code',hourly:'temperature_2m,precipitation_probability,precipitation'});
  forecastCache.set(c.id,{...previous,loading:true,attempted:true,error:false,status:'正在获取意大利当地天气…'});
  if(state.guideCity===c.id&&state.guide==='天气与穿衣')renderGuide();
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  try{
    const response=await fetch('https://api.open-meteo.com/v1/forecast?'+params,{signal:controller.signal});
    if(!response.ok)throw new Error('天气服务返回 '+response.status);
    const {daily,current,hourly}=await response.json();
    if(!Array.isArray(daily?.time)||!Array.isArray(daily.temperature_2m_min)||!Array.isArray(daily.temperature_2m_max))throw new Error('缺少预报数据');
    const rows=daily.time.map((date,i)=>({date,min:daily.temperature_2m_min[i],max:daily.temperature_2m_max[i],rain:daily.precipitation_probability_max?.[i]??null,code:daily.weather_code?.[i]})).filter(r=>Number.isFinite(r.min)&&Number.isFinite(r.max));
    if(!rows.length)throw new Error('暂无有效预报');
    const result={current,rows,hourly,loading:false,attempted:true,error:false,updatedAt:Date.now(),status:'天气已更新。'};
    forecastCache.set(c.id,result);cache('weather-'+c.id,result);
  }catch{
    forecastCache.set(c.id,{...previous,loading:false,attempted:true,error:true,status:previous?.rows?.length?'无法联网，保留上次数据；可点击刷新重试。':'暂时无法获取天气，请检查网络后重试。'});
  }finally{clearTimeout(timer);}
  if(state.guideCity===c.id&&state.guide==='天气与穿衣')renderGuide();
}
function guideOn(id,topic){
  if(byCity(id))state.guideCity=id;
  if(topics.includes(topic))state.guide=topic;
  renderGuide();switchView('guide');
}

function openDialog(type){
  const d=$(type+'-dialog');if(!d.open)d.showModal();return d;
}
function closeDialog(type){const d=$(type+'-dialog');if(d.open)d.close();}
for(const type of ['detail','saved','sources']){
  const dialog=$(type+'-dialog');
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const b=dialog.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
  });
}
function openDetail(id){
  const restaurant=byRestaurant(id);
  if(restaurant){openRestaurant(restaurant);return;}
  const p=byPoi(id), c=p?byCity(p.city):byCity(id);if(!c)return;
  state.detail=id;
  const item=p??c, image=p?sightImage(p):c.id;
  const links=p?fromPoi(p.id):DAYS.filter(d=>d.cities.includes(c.id));
  $('detail-content').innerHTML=`
    <div class="dialog-image">${photo(image,item.name)}<span>${p&&SIGHT_DETAILS.images[p.id]?'Wikimedia Commons · 地点照片':photoAttribution}</span></div>
    <div class="dialog-body">
      <p class="eyebrow kicker">${esc(item.local)} · ${p?normalizedType(p):c.stay}</p>
      <h2 id="detail-heading">${esc(item.name)}</h2>
      <p class="intro">${esc(p?(SIGHT_DETAILS.highlights[p.id]||p.desc):item.desc)}</p>
      ${p?`<h3>门票</h3><p>${esc(sightTicket(p))}</p>`:''}<h3>${p?'现场怎么看':'团程与住宿'}</h3>
      <p>${p?esc(p.tip):esc(c.hotel)+' · '+esc(c.stay)+'。以团方确认单为准。'}</p>
      <div class="slot-links">${links.map(d=>`<button type="button" class="small-link" data-day="${d.date}" data-go-day>01.${d.date} 团程</button>`).join('')}</div>
      <div class="detail-actions">
        ${button(icon('pin')+' 地图定位',p?'data-locate="'+p.id+'"':'data-focus-city="'+c.id+'"')}
        ${heartButton(id,true)}
        ${!p?button('美食','data-guide-city="'+c.id+'" data-topic="当地美食"'):''}
        ${!p?button('景点','data-show-city="'+c.id+'"'):''}
      </div>
      ${placeLinks({...item,name:item.name,coord:item.coord})}${p?`<p>${safeLink(sightGuide(p),'游览攻略 · Wikivoyage（英文）')}${sightCredit(p)}</p>`:''}
    </div>`;
  openDialog('detail');
}
function openRestaurant(r){
  state.detail=r.id;
  $('detail-content').innerHTML=`<div class="dialog-image">${photo(r.image,r.name+' 推荐菜')}<span>菜品示意 · Wikimedia Commons</span></div>
    <div class="dialog-body"><p class="eyebrow kicker">餐馆 · ${byCity(r.city).name} · ${esc(r.local)}</p><h2 id="detail-heading">${esc(r.name)}</h2>
      <p class="intro">${esc(r.desc)}</p><p class="restaurant-note">${esc(r.note)}</p><div class="restaurant-facts"><p><strong>人均预算（估计）</strong>${esc(r.price)}</p><p><strong>口味 / 推荐菜</strong>${esc(r.taste)}</p><p><strong>等位预留（估计）</strong>${esc(r.wait)}</p></div>
      <p class="guide-footnote">价位和排队时间均为旅行规划参考估计，非实时数据；菜单、营业和预约政策请出发前以店铺页面为准。</p>
      <div class="detail-actions">${heartButton(r.id,true)}</div>
      ${placeLinks(r)}${foodCredit(r.image)}
    </div>`;
  openDialog('detail');
}
function renderSaved(){
  $('saved-count').textContent=state.saved.size;
  $('saved-content').innerHTML=`<div class="dialog-body"><h2 id="saved-heading">我的收藏</h2><p>收藏保存于当前浏览器。</p><div class="saved-list">${[...state.saved].map(id=>{
    const p=byPoi(id)??byRestaurant(id)??byCity(id);return p?`<div class="saved-row"><strong>${esc(p.name)}</strong>${button('查看','data-saved-item="'+p.id+'"')}${heartButton(p.id,true)}</div>`:'';
  }).join('')||'<p>还没有收藏。点城市详情或景点旁的爱心即可添加。</p>'}</div></div>`;
}
function toggleSave(id){
  if(!byPoi(id)&&!byRestaurant(id)&&!byCity(id))return;
  const previous=state.saved.has(id);
  if(previous)state.saved.delete(id);else state.saved.add(id);
  cache('saved',[...state.saved]);renderSaved();
  if(state.filter==='收藏')renderSights();
  for (const el of document.querySelectorAll('[data-heart]'))if(el.dataset.heart===id){
    el.setAttribute('aria-pressed',!previous);el.setAttribute('aria-label',(previous?'收藏 ':'取消收藏 ')+(byPoi(id)??byRestaurant(id)??byCity(id)).name);
  }
  const dialog=['saved','detail'].find(type=>$(type+'-dialog').open);
  if(dialog)$(dialog+'-dialog').querySelector(`[data-heart="${id}"]`)?.focus({preventScroll:true});
  else toast(previous?'已取消收藏':'已加入收藏');
}

function renderSources(){
  $('sources-content').innerHTML=`<div class="dialog-body"><h2 id="sources-heading">资料与地图来源</h2>
    <p>团程、参考航班、住宿及照片取自《意大利冬访》PDF 第 1–13 页，团队用车见第 15 页。文化交流地点、门票、餐食与行程细节以最终确认单为准。</p>
    <p>餐馆价格为一人一餐的预算估计，不含酒水；排队是建议预留时间，不是商家实时数据。推荐理由参考店铺与公开旅游资料。食物照片展示菜品类型，并非对应餐馆出品实拍。</p><p>城市及景点介绍参考各地旅游局与场馆。离线地图来自 OpenStreetMap / Overpass（仅所选城市中心区域，非导航用途），在线地图由 Google 提供。点位为地标参考位置。</p>
    <p>气象历史期为 1991–2020 年 1 月 20–29 日。在线地图、街景和 Google Earth 链接需要联网；离线地图仅用于位置辨认，不是导航数据。</p>
    <div class="source-list">${Object.keys(SOURCES).map(sourceLink).join('')}</div><h3>景点图片署名</h3>${Object.values(SIGHT_DETAILS.credits).map(c=>safeLink(c.url,'Wikimedia Commons · 原图作者及许可')).join('<br>')}<h3>菜品图片署名</h3>${typeof FOOD_CREDITS!=='undefined'?FOOD_CREDITS.map(c=>foodCredit(c.id)).join(''):''}</div>`;
}

document.addEventListener('click',e=>{
  const el=e.target.closest('button,[role=button]');
  if(!el)return;
  const d=el.dataset;
  if(d.close){closeDialog(d.close);return;}
  if(d.weatherMode){state.weatherMode=d.weatherMode;renderGuide();return;}
  if(d.day){const go=d.goDay!==undefined;if(go)closeDialog('detail');setDay(d.day,go,true);return;}
  if(d.mapCity||d.cityInfo||d.poi){openDetail(d.mapCity??d.cityInfo??d.poi);return;}
  if(d.heart){toggleSave(d.heart);return;}
  if(d.focusCity||d.locate){
    const p=byPoi(d.locate)||byRestaurant(d.locate);closeDialog('detail');mapFocus(p?.city??d.focusCity,p?.id);switchView('journey');setTimeout(()=>$('journey').scrollIntoView({block:'start',behavior:'instant'}),40);return;
  }
  if(d.savedItem){closeDialog('saved');openDetail(d.savedItem);return;}
  if(d.city||d.showCity){
    const id=d.city??d.showCity;
    state.city=d.showCity?id:state.city===id?null:id;if(d.showCity)state.filter='景点';state.all=false;
    state.query='';$('search').value='';renderCities();renderSights();
    if(d.showCity){closeDialog('detail');switchView('explore');}
    else $('city-cards').querySelector(`[data-city="${id}"]`)?.focus({preventScroll:true});
    return;
  }
  if(d.filter){state.filter=d.filter;state.all=false;renderSights();$('sight-filter').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});return;}
  if(d.guideCity){closeDialog('detail');guideOn(d.guideCity,d.topic);return;}
  if(d.topic){state.guide=d.topic;renderGuide();$('guide-tabs').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});return;}
  switch(el.id){
    case 'open-saved':renderSaved();openDialog('saved');break;
    case 'open-sources':renderSources();openDialog('sources');break;
    case 'map-plus':mapZoom(1.45);break;
    case 'map-minus':mapZoom(1/1.45);break;
    case 'map-reset':resetMap();break;
    case 'street-layer':setMapLayer('street');break;
    case 'google-layer':setMapLayer('google');break;
    case 'more-sights':state.all=!state.all;renderSights();break;
    case 'refresh-forecast':getForecast();break;
  }
});
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.id==='map-city'){mapFocus(el.value);return;}
  if(el.id==='guide-city'){state.guideCity=el.value;renderGuide();}
  if(el.dataset.pack!==undefined){const i=Number(el.dataset.pack);if(el.checked)state.pack.add(i);else state.pack.delete(i);cache('pack',[...state.pack]);}
});
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.id==='search'){state.query=el.value;state.city=null;state.filter='全部';state.all=false;renderCities();renderSights();}
});
const HERO_CITIES={rome:{title:['永恒','罗马'],subtitle:'古迹、广场与冬日街巷',location:'罗马 · 古迹与广场',image:'assets/rome.jpg'},vatican:{title:['艺术','梵蒂冈'],subtitle:'馆藏、穹顶与圣彼得广场',location:'梵蒂冈 · 博物馆与大教堂',image:'assets/vatican.jpg'},florence:{title:['文艺','佛罗伦萨'],subtitle:'穹顶、绘画与阿尔诺河畔',location:'佛罗伦萨 · 穹顶与阿尔诺河',image:'assets/florence.jpg'},bologna:{title:['拱廊','博洛尼亚'],subtitle:'大学、双塔与赭红色街区',location:'博洛尼亚 · 拱廊与双塔',image:'assets/bologna.jpg'},milan:{title:['设计','米兰'],subtitle:'哥特建筑、艺术与当代设计',location:'米兰 · 大教堂与设计',image:'assets/milan.jpg'}};
function switchView(view,focus=false){
  const id=['journey','explore','guide'].includes(view)?view:'explore';
  const previous=document.body.dataset.activeView||'';
  document.querySelectorAll('[data-view-panel]').forEach(panel=>panel.classList.toggle('is-active',panel.dataset.viewPanel===id));
  document.querySelectorAll('.nav-tab').forEach(tab=>{const active=tab.dataset.view===id;tab.classList.toggle('nav-current',active);tab.setAttribute('aria-pressed',active);});
  if(focus)document.querySelector(`[data-view-panel="${id}"]`)?.focus?.({preventScroll:true});
  $('hero').hidden=id!=='explore';
  document.body.dataset.activeView=id;
  requestAnimationFrame(()=>{if(id==='journey'&&street){street.invalidateSize();renderStreetLabels();}});
  history.replaceState(null,'','#view='+id);
  if(previous!==id){clearTimeout(heroScrollTimer);window.scrollTo({top:0,behavior:'instant'});requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'instant'}));}
}
let heroCity=null,heroAnimation=0,heroScrollTimer=0;
function switchHero(city,showPlaces=false){
  const h=HERO_CITIES[city]||HERO_CITIES.rome;
  const hero=$('hero'),photo=document.querySelector('.hero-slide-image');
  const sameCity=heroCity===city;
  cancelAnimationFrame(heroAnimation);
  clearTimeout(heroScrollTimer);
  hero.querySelectorAll('.incoming-photo,.hero-wipe').forEach(n=>n.remove());
  const old=heroCity;heroCity=city;hero.dataset.coverCity=city;
  state.city=city;state.guideCity=city;state.query='';$('search').value='';
  if(showPlaces){state.filter='全部';state.all=true;}
  state.day=byCity(city).day;renderDay();renderCities();renderSights();renderGuide();mapFocus(city);
  const setText=()=>{
    $('main-title').innerHTML=h.title.map(x=>`<span class="hero-title-line">${esc(x)}</span>`).join('');
    $('hero-subtitle').textContent=h.subtitle;$('hero-location').textContent=h.location;
  };
  setText();
  const finish=()=>{
    if(showPlaces&&document.body.dataset.activeView==='explore'&&heroCity===city){
      // 给封面转场后的画面留出停留时间，再带用户看到城市卡片与筛选区。
      heroScrollTimer=window.setTimeout(()=>{
        if(document.body.dataset.activeView==='explore'&&heroCity===city)scrollToExplore();
      },2000);
    }
  };
  if(!old||sameCity||matchMedia('(prefers-reduced-motion: reduce)').matches){photo.style.backgroundImage=`url('${h.image}')`;finish();}
  else{
    const next=document.createElement('div');next.className='hero-slide-image incoming-photo';next.style.backgroundImage=`url('${h.image}')`;photo.after(next);
    const mist=document.createElement('div');mist.className='hero-wipe';hero.append(mist);
    let begin=null;
    function frame(now){
      begin??=now;const t=Math.min(1,(now-begin)/1100),p=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,edge=p*140;
      next.style.maskImage=`linear-gradient(to left,black ${edge-40}%,transparent ${edge}%)`;
      next.style.webkitMaskImage=next.style.maskImage;
      mist.style.opacity=String(Math.sin(Math.PI*t)*.7);mist.style.transform=`translateX(${50-100*p}%)`;
      if(t<1)heroAnimation=requestAnimationFrame(frame);else{photo.style.backgroundImage=`url('${h.image}')`;next.remove();mist.remove();finish();}
    }
    next.style.maskImage='linear-gradient(to left,transparent,transparent)';heroAnimation=requestAnimationFrame(frame);
  }
  document.querySelectorAll('button[data-hero-city]').forEach(btn=>{const active=btn.dataset.heroCity===city;btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',active);});
  requestAnimationFrame(()=>{const active=hero.querySelector('.hero-thumb.active');if(active){const rail=hero.querySelector('.hero-rail');rail.style.setProperty('--ring-y',(active.offsetTop+active.offsetHeight/2)+'px');}});
}
window.addEventListener('scroll',()=>document.querySelector('.topbar').classList.toggle('is-scrolled',scrollY>100),{passive:true});
window.addEventListener('hashchange',()=>switchView(location.hash.replace('#view=','').replace('#','')));
document.querySelectorAll('button[data-view]').forEach(button=>button.addEventListener('click',()=>switchView(button.dataset.view)));
function scrollToPlaces(){
  const top=document.querySelector('.sights-top').getBoundingClientRect().top+scrollY;
  const header=document.querySelector('.topbar').getBoundingClientRect().height;
  window.scrollTo({top:Math.max(0,top-header-16),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function scrollToExplore(){
  const target=document.querySelector('#explore');
  if(!target)return;
  const top=target.getBoundingClientRect().top+scrollY;
  const header=document.querySelector('.topbar').getBoundingClientRect().height;
  window.scrollTo({top:Math.max(0,top-header-10),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
document.querySelector('[data-open-places]').addEventListener('click',()=>{state.all=true;renderSights();scrollToPlaces();});
document.querySelectorAll('button[data-hero-city]').forEach(button=>button.addEventListener('click',()=>switchHero(button.dataset.heroCity,true)));
$('map-city').innerHTML=CITIES.map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
switchHero('rome');switchView(location.hash.replace('#view=','').replace('#','')||'explore');
renderDay();renderMap();renderCities();renderSights();renderGuide();renderSaved();setMapLayer('street');

// PWA: install from the browser and explicitly prepare the full offline bundle.
let deferredInstall=null;
const installApp=$('install-app'),offlineDownload=$('offline-download');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredInstall=event;installApp.hidden=false;});
installApp?.addEventListener('click',async()=>{
  if(!deferredInstall){toast('请打开浏览器菜单，选择“添加到桌面”');return;}
  deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;installApp.hidden=true;
});
window.addEventListener('appinstalled',()=>{installApp.hidden=true;toast('已安装到桌面');});
if('serviceWorker' in navigator && location.protocol!=='file:'){
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>{offlineDownload.hidden=false;}).catch(()=>{});
  navigator.serviceWorker.addEventListener('message',event=>{if(event.data?.type==='CACHED')toast('离线资料已准备完成');if(event.data?.type==='CACHE_FAILED')toast('离线资料未完成，请联网后重试');});
  const wasControlled=Boolean(navigator.serviceWorker.controller);let refreshing=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(wasControlled&&!refreshing){refreshing=true;location.reload();}});
}
offlineDownload?.addEventListener('click',()=>{
  const worker=navigator.serviceWorker?.controller;
  if(!worker){toast('正在准备离线资料，请稍后再点一次');return;}
  worker.postMessage({type:'CACHE_ALL'});toast('正在准备离线资料…');
});
