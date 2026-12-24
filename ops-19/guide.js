
'use strict';
const letters={Л:'левое крыло',П:'правое крыло',Ц:'центр',Ю:'нижний ряд'};
const codes={Ц2:'зал проектной группы',Ю1:'зал проектной группы',Ю5:'переговорная',Ц4:'щитовая',П4:'пост охраны',Л4:'предполагаемый санузел',П1:'предполагаемый санузел',Д1:'основная лестница',Д3:'запасная лестница',Д2:'дверь поста охраны',Д4:'дверь щитовой'};
const roomLink=code=>`#room/${({Д2:'П4',Д4:'Ц4'})[code]||code}`;
function keyRooms(){
 return `<div class="roomKey"><div class="plainKey">Буква указывает часть плана, цифра — номер комнаты в ней.</div><div class="roomTags">${['Ц2','Ю1','Ю5','П4','Ц4'].map(id=>`<a href="${roomLink(id)}"><b>${id}</b> ${codes[id].replace('зал проектной группы','проектный зал')} <span>· ${letters[id[0]]}</span></a>`).join('')}</div></div>`;
}
const powerPage=[35,31,32,32,33,34,34];
const powerFocus=['Время всех ветвей','Расчёт охраны','Расчёт ПС1','Расчёт ПС2','Питание дверей','Питание пульта','Расчёт для ПК'];
const powerClock=['25 ч 36 мин','28,25 ч','27,55 ч','27,58 ч','25,72 ч','26,38 ч','25,60 ч'];
function powerGuide(k){
 const n=powerPage[k], label=['Весь комплекс','Охрана','ПС1','ПС2','СКУД','Пульт','ПК с монитором'][k];
 return `<section class="panel sourceGuide" aria-label="Где найти расчёт">
 <div class="guideHead"><h2>Где найти расчёт</h2><span>Раздел 5.5</span></div>
 <div class="guideGrid">
 <button class="jump ${k===1?'isMain':''}" data-photo="slides/8" data-focus="slide8">${ico('slides',20)}<span><b>Слайд 8</b><small>Ток и батареи охраны</small></span>${chev}</button>
 <button class="jump ${k===1?'':'isMain'}" data-photo="slides/9" data-focus="slide9.${k}">${ico('slides',20)}<span><b>Слайд 9</b><small>${label} · ${powerClock[k]}</small></span>${chev}</button>
 <button class="jump bookJump" data-photo="course/${n}" data-focus="p${k}.${n}">${ico('file',20)}<span><b>Курсовая · с. ${n}</b><small>${powerFocus[k]}</small></span>${chev}</button>
 </div></section>`;
}
function slideFocus(id){
 if(id.startsWith('piece'))return speechCropFocus(id);
 if(id==='slide8')return [72.27,17.92,24.38,53.33,'Охрана · таблица справа','Ток от батарей равен 1,455 А в дежурстве и 1,955 А с запасом на тревогу.','Нужно 46,09 А·ч. Выбрано 2 × 26 = 52 А·ч.'];
 if(!/^slide9\.[0-6]$/.test(id))return;
 const k=+id.split('.')[1],row=[5,0,2,1,4,3,5][k];
 return [72.27,25.55+row*8.19,24.38,8.19, (k?branchData[k-1][0]:'Время всего комплекса')+' · '+powerClock[k],(k===6||!k)?'Первым разрядится источник питания компьютера. 0,60 часа — это 36 минут.':'В таблице показано время. Расчёт приведён в курсовой на с. '+powerPage[k]+'.',''];
}
const targetKey=(p,tag='',scope='')=>{
 const table=String(tag).match(/^Табл(?:ица|\.)\s*(\d+)(?!\d|[–-])/);
 const keys=[scope&&scope+'.'+p,table&&`b${table[1]}.${p}`,String(p)];
 return keys.find(key=>key&&Object.hasOwn(anchors,key))||'';
};
function bottomCount(n){
 return `<div class="pager pageCounter"><button class="icoBtn" aria-label="Предыдущая страница" data-go="page/${n-1}" ${n===1?'disabled':''}>${ico('left')}</button><b>Страница ${n} из 50</b><button class="icoBtn" aria-label="Следующая страница" data-go="page/${n+1}" ${n===50?'disabled':''}>${ico('right')}</button></div>`;
}
function showSource(src,focus=''){
 [viewMode,viewPage]=src.split('/');viewPage=+viewPage;
 const fig=viewMode==='fig',slide=viewMode==='slides',max=slide?11:50;
 if(!['course','slides','fig'].includes(viewMode)||!(viewPage>=1&&viewPage<=max))return;
 const doc=slide?'slides':'course',title=slide?'Слайд '+viewPage:fig?(viewPage===6?'План этажа':'Схема '+data.schemes[viewPage-45].letter):'Курсовая · с. '+viewPage;
 const focusBox=fig?schemeFocus(viewPage,focus):slide?slideFocus(focus):viewMode==='course'&&Object.hasOwn(anchors,focus)?anchors[focus]:null;
 const links=slide?mapSlides[viewPage-1][1]:[];
 const k=focus==='slide8'?1:focus.startsWith('slide9.')?+focus.split('.')[1]:0;
 const shortcuts=slide?`<div class="slideLinks"><b>В курсовой</b> ${focusBox&&!focus.startsWith('piece')?ref(powerPage[k],powerFocus[k],'p'+k):''}${links.filter(([p])=>!focusBox||focus.startsWith('piece')||p!==powerPage[k]).map(([p,label])=>ref(p,label,'t'+viewPage)).join('')}</div>`:'';
 const note=focusBox?`<div class="focusRead"><div><strong>${esc(focusBox[4])}</strong><button class="act" data-highlight aria-pressed="true">${fig?'Вся схема':slide?'Весь слайд':'Вся страница'}</button></div>${focusBox[5]?`<p>${esc(focusBox[5])}</p>`:''}${focusBox[6]?`<b>${esc(focusBox[6])}</b>`:''}</div>`:'';
 const mark=focusBox?`<span class="lit" aria-hidden="true" style="left:${focusBox[0]}%;top:${focusBox[1]}%;width:${focusBox[2]}%;height:${focusBox[3]}%"></span>`:'';
 v.innerHTML=`<header><b>${title}</b>${['minus','plus','fit','close'].map((ic,i)=>`<button data-zoom="${ic}" class="icoBtn" aria-label="${['Уменьшить','Увеличить','По ширине','Закрыть'][i]}">${ico(ic)}</button>`).join('')}</header>${note}<div class="scroll"><div class="canvasSheet ${fig?'spotLine':''}"><img alt="${title}" src="assets/${viewMode}${viewPage}.webp?v=9">${mark}${tapLayer(src)}</div></div>${shortcuts}<div class="pager">${!fig?`<button class="icoBtn" aria-label="Предыдущая страница" data-photo="${viewMode}/${viewPage-1}" ${viewPage===1?'disabled':''}>${ico('left')}</button>`:''}
 <a href="${doc}.pdf?v=9#page=${viewPage}" target="_blank" rel="noopener">${ico('file',16)}PDF · ${viewPage} из ${max}</a>${!fig?`<button class="icoBtn" data-photo="${viewMode}/${viewPage+1}" aria-label="Следующая страница" ${viewPage===max?'disabled':''}>${ico('right')}</button>`:''}</div>`;
 if(!v.open)v.showModal();
 const sheet=v.querySelector('.canvasSheet'),pic=sheet.querySelector('img'),box=sheet.parentElement;
 zoom=1;
 function center(active){
  if(!sheet.isConnected)return;
  zoom=active&&focusBox?(fig?Math.min(box.clientWidth<680?4.25:1.9,Math.max(1,76/focusBox[2])):slide?(focus.startsWith("piece")?Math.max(1,Math.min(box.clientWidth<600?4.75:1.75,77/focusBox[2])):(box.clientWidth<600?2.45:1)):Math.min(1.38,Math.max(1,96/focusBox[2]))):1;
  sheet.style.width=zoom*100+'%';
  box.scrollTop=active&&focusBox?Math.max(0,Math.min(sheet.offsetHeight*focusBox[1]/100-15,sheet.offsetHeight*(focusBox[1]+focusBox[3]/2)/100-box.clientHeight/2)):0;
  box.scrollLeft=active&&focusBox?sheet.offsetWidth*(focusBox[0]+focusBox[2]/2)/100-box.clientWidth/2:0;
 }
 const markCtl=v.querySelector('[data-highlight]');
 if(markCtl)markCtl.onclick=()=>{
  const active=markCtl.getAttribute('aria-pressed')!=='true';
  markCtl.setAttribute('aria-pressed',String(active));markCtl.textContent=active?(fig?'Вся схема':slide?'Весь слайд':'Вся страница'):'К выделению';
  sheet.querySelector('.lit').hidden=!active;center(active);
 };
 const onload=()=>requestAnimationFrame(()=>center(Boolean(focusBox)));
 if(pic.complete)onload();else pic.onload=onload;
}

function stepSources(pages,k,i){
 const main=[[26,30,25,30,30,36],[31,12,31,31,31,31],[32,32,32,32,32],[32,32,32,32,32],[33,29,33,33],[34,34],[34,34,34,34]][k][i];
 const sc='s'+k+'.'+i;
 return '<div class="sourceRow">'+ref(main,'В курсовой',sc)+pages.filter(x=>x!==main).map(p=>ref(p,'',sc)).join('')+'</div>';
}
