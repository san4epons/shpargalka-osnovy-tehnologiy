
'use strict';
// Coordinates are in the 759 × 382 drawing. Keep the same targets on the page, slide and zoomed sheet.
const tapMemo=new Map();
function tapMap(src){
 const id=Number(src.split('/')[1]);
 return src.startsWith('fig/')&&id>=45&&id<=50?[id,0,0,100,100,1,0]:cropMaps[src];
}
const tapPct=x=>parseFloat(x.toFixed(5))+'%';
const tapRect=([x,y,w,h])=>`left:${tapPct(x)};top:${tapPct(y)};width:${tapPct(w)};height:${tapPct(h)}`;
const tapUnits=([x,y,w,h])=>[x/7.59,y/3.82,w/7.59,h/3.82];
// Split overlapping tap targets along the perpendicular bisectors between symbols.
function tapCell(d,list){
 const r=d.kind==='card'?28:22;
 let poly=[[-r,-r],[r,-r],[r,r],[-r,r]];
 for(const other of list){
  const u=other.x-d.x,v=other.y-d.y,k=(u*u+v*v)/2;
  if(!k||k>4*r*r)continue;
  const cut=[],val=a=>a[0]*u+a[1]*v-k;
  poly.forEach((a,i)=>{
   const b=poly[(i+1)%poly.length],s=val(a),t=val(b);
   if(s<=0)cut.push(a);
   if((s<=0)!==(t<=0))cut.push([a[0]+(b[0]-a[0])*s/(s-t),a[1]+(b[1]-a[1])*s/(s-t)]);
  });
  poly=cut;
 }
 const clip=poly.map(pair=>pair.map(a=>tapPct((a/r+1)*50)).join(' ')).join(',');
 return tapRect(tapUnits([d.x-r,d.y-r,2*r,2*r]))+`;clip-path:polygon(${clip})`;
}
function tapHit(key,label,css,kind='part'){
 return `<button type="button" class="tapHit tap-${kind}" data-tap="${key}" aria-label="${esc(label)}" title="${esc(label)}" style="${css}"></button>`;
}
function tapPoint(p,j){
 const d=sensorDots[p][j],info=deviceInfo(p,j);
 const label=info.title+' · '+info.context+(info.count>1?` · ${info.order} из ${info.count}`:'');
 return tapHit(`${p}.p.${j}`,label,tapCell(d,sensorDots[p]),d.kind);
}
const tapNodes={
 45:[null,null,null,null,3,3],46:[null,null,null,null],47:[null,null,null,null,1,1],
 48:[0,1,0,5,5,4,4,5],49:[0,0,1,1,2,4,4,6],50:[0,0,2,3,3,3,3,7,7,6]
};
const tapLegend={
 45:[[36,324,213,29],[260,324,226,29],[496,324,210,29]],
 46:[[22,324,159,29],[184,324,154,29],[341,324,166,29],[513,324,183,29]],
 47:[[52,352,651,24],[55,325,162,25],[217,325,182,25],[399,325,186,25],[585,325,118,25]]
};
function tapLayer(src){
 const map=tapMap(src);
 if(!map)return '';
 const [p,x,y,w,h,visible,trim]=map,key=p+'-'+visible;
 if(!tapMemo.has(key)){
  let out='';
  const part=(kind,j,box,title)=>{
   if(box[1]+box[3]*.5>(visible+trim)*100)return;
   out+=tapHit(`${p}.${kind}.${j}`,title,tapRect(box));
  };
  tapNodes[p].forEach((_,j)=>{
   if((p===50&&[3,8].includes(j))||(p===49&&j===7))return;
   const box=figNodes[p][j];part('n',j,box,box[4]);
  });
  if(p>47||p===46)figSpots[p].forEach((box,j)=>{
   if(p===46&&j!==4&&j!==5)return;
   part('d',j,box,deviceNotes[p-45][j][0]);
  });
  if(sensorDots[p]){
   if(visible>.9)tapLegend[p].forEach((a,j)=>{
    if(p===47&&j)part('p',j-1,tapUnits(a),sensorDots[47][j-1].place);
    else part('d',j,tapUnits(a),deviceNotes[p-45][j][0]);
   });
   out+=sensorDots[p].map((_,j)=>tapPoint(p,j)).join('');
  }
  tapMemo.set(key,out);
 }
 return `<div class="tapZones" style="${tapRect([x,y,w,h])};clip-path:inset(${tapPct(trim*100)} 0 ${tapPct(Math.max(0,1-visible-trim)*100)} 0)">${tapMemo.get(key)}</div>`;
}
function interactivePhoto(type,i,base){
 const src=type+'/'+i, map=tapMap(src);
 if(!map)return base;
 const label=map[0]===47?'Нажмите на «К» у двери':map[0]>47?'Нажмите на блок схемы':'Нажмите на датчик';
 return `<div class="tapFrame">${base}${tapLayer(src)}</div><div class="tapTip"><span><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 10a6 6 0 1 1 11-2M9 15V7a1.6 1.6 0 0 1 3.2 0v5l1-1 6 2c1 .4 1.6 1.7 1.4 3l-1 6H10l-5-7a1.6 1.6 0 0 1 2.4-2z"/></svg>${label}</span><button type="button" data-photo="${src}">${ico('zoom',17)}Увеличить</button></div>`;
}
// Enlarge the exact portion of the original plan. Neighbours in the crop are also selectable.
function tapMini(p,j){
 const list=sensorDots[p],d=list[j],w=112,h=40;
 const x=Math.min(759-w,Math.max(0,d.x-w/2)),y=Math.min(382-h,Math.max(0,d.y-h/2));
 let near='';
 list.forEach((b,k)=>{
  if(Math.abs(b.x-x-w/2)<w/2&&Math.abs(b.y-y-h/2)<h/2&&j!==k)near+=tapPoint(p,k);
 });
 return `<div class="tapMini"><div class="tapCrop" style="${tapRect([-100*x/w,-100*y/h,75900/w,38200/h])}"><img src="assets/fig${p}.webp?v=7" alt="">${near}<span class="tapRing" style="left:${tapPct(d.x/7.59)};top:${tapPct(d.y/3.82)}"></span></div></div>`;
}
function tapBlock(p,kind,j){
 const si=p-45,node=kind==='n'?figNodes[p][j]:null,sj=node?tapNodes[p][j]:j;
 const head=['Компьютер с АРМ «Орион Про»','Связь компьютера с пультом','Сетевой контроллер','Линия связи и повторитель'];
 const reason=['Я разместил компьютер на посту П4. Здесь дежурный видит события со всего этажа и может открыть журнал.','На посту компьютер и пульт находятся рядом. Через этот интерфейс события попадают в журнал «Орион Про».','Я свёл здесь события от охраны, пожарных блоков и дверей. Пульт обменивается данными с приборами даже при отключении компьютера.','Я объединил приборы общей линией. Повторитель разделяет её на участки. Шлейфы датчиков подключены к блокам отдельно.'];
 const row=deviceNotes[si][sj];
 const [title,how,answer,pages]=row||[node[4],node[5],reason[j],[8,9]];
 return {title:node?node[4]:title,subtitle:node?(row?title:head[j]):data.schemes[si].title,how:node?node[5]:how,answer,si,sj:sj??30,refs:pages,line:'Схема '+data.schemes[si].letter+' · с. '+p,context:'',fine:''};
}
function tapSource(info,d,page){
 if(!d)return scopeHints[info.si][info.sj]||'';
 const key=page===21?d.door:(page===11||page===16)?d.line:'';
 if(key&&/^(?:Д[1-4]|(?:О|ПС)[12]\.\d{2})$/.test(key)){
  const term=dict[exactIndex(key)];
  if(term)return scopeTerm(term);
 }
 return 'r'+d.room;
}
function tapContent(key){
 const [id,kind,index]=key.split('.'),p=+id,j=+index;
 const d=kind==='p'?sensorDots[p][j]:null;
 const info=d?deviceInfo(p,j):tapBlock(p,kind,j);
 const {si,sj,title,subtitle,line,context,how,answer,fine,refs:pages}=info;
 const count=info.count>1?`<span class="tapCount">${info.order} из ${info.count}</span>`:'';
 const links=pages.map((page,k)=>ref(page,k?'':'Курсовая',tapSource(info,d,page))).join('');
 return `<div class="tapHeader">${signIcon(si,sj)}<div><h2 id="sensorTitle">${esc(title)}</h2><div>${esc(subtitle)}</div></div><button class="icoBtn" data-shut-sensor type="button" aria-label="Закрыть карточку" autofocus>${ico('close',22)}</button></div>
 <div class="tapBody">${d?tapMini(p,j):''}
 <div class="tapPlace">${context?`<div><strong>${esc(context)}</strong>${count}</div>`:''}<span>${esc(line)}</span></div>
 <section><h3>Как работает</h3><p>${esc(how)}</p></section>
 <section><h3>${p>47?'Зачем это нужно':'Почему здесь'}</h3><p>${esc(answer)}</p></section>
 ${fine?`<div class="tapFine">${esc(fine)}</div>`:''}
 <div class="refs">${links}</div></div>`;
}
function showSensor(key){
 const dlg=$('#sensor');
 dlg.innerHTML=tapContent(key);
 if(!dlg.open)dlg.showModal();
 else dlg.querySelector('[data-shut-sensor]').focus({preventScroll:true});
 dlg.scrollTop=0;
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button)return;
 if(button.dataset.tap)showSensor(button.dataset.tap);
 else if(button.closest('#sensor')&&(button.hasAttribute('data-shut-sensor')||button.dataset.photo))$('#sensor').close();
});

