
'use strict';
const dict=data.terms;
const defByName=new Map();
const normCode=x=>x.toLowerCase().replace(/ё/g,'е').replace(/[\s«»"()№‐–—‑-]/g,'').replace(/,/g,'.');
const exactIndex=code=>defByName.get(normCode(code));
const addDefinition=(name,full,desc,icon,dest,pages,cat,aliases='')=>{
 let n=dict.findIndex(e=>e.name===name);
 if(n<0){n=dict.length;dict.push({name,aliases})}
 Object.assign(dict[n],{name,full,desc,icon,dest,pages,cat,aliases:[dict[n].aliases,aliases].filter(Boolean).join(' ')});
};
for(const [name,full,desc,icon,dest,pages] of extraCodes)addDefinition(name,full,desc,icon,dest,pages,name.includes('.')?'Шлейфы':'План');
for(const room of rooms.filter(r=>letters[r.group])){
 const id=room.id, location=letters[id[0]], no=id[1], title=codes[id];
 const desc=({Ц2:'Здесь работают проектировщики. Два датчика движения и четыре дымовых.',Ю1:'Второй проектный зал. Два датчика движения и четыре дымовых.',Ю5:'Комната для встреч с заказчиками. Два датчика движения и четыре дымовых.',Ц4:'Вход через Д4 по карте. О2.18 следит за дверью, О2.08 за движением, ПС2.08 за дымом.',П4:'Дежурный видит события на пульте и компьютере. Вход по карте через Д2.',Л4:'По принятому допущению датчики внутри не ставили.',П1:'По принятому допущению датчики внутри не ставили.'})[id]||'Внутри один датчик движения и два дымовых извещателя.';
 addDefinition(id,title?title[0].toUpperCase()+title.slice(1):'Помещение № '+no+', '+location,(title?location[0].toUpperCase()+location.slice(1)+', ':'')+num(room.area,1)+' м². '+desc,'rooms','room/'+id,[6,7,11,16,45,46],'План',location+' '+id[0]+' '+no);
}
for(const [i,full,desc,icon,dest] of [
 [0,'Охранная сигнализация','Замечает движение и открытие дверей. На пульте видно, в какой зоне сработал датчик.','shield','sys/0'],
 [1,'Пожарная сигнализация','Дымовые датчики и ручные кнопки сообщают о пожаре. Пульт показывает номер линии.','fire','sys/1'],
 [2,'Система контроля и управления доступом','Считыватель передаёт код карты контроллеру. Если проход разрешён, контроллер открывает дверь.','key','sys/3'],
 [3,'Охранно-пожарная сигнализация','Объединяет охрану и пожарную сигнализацию. Для каждой в проекте выделено по два блока.','shield','systems'],
 [4,'Система оповещения и управления эвакуацией людей при пожаре','Звуковые сигналы предупреждают об опасности. Световые табло показывают выходы.','sound','sys/2'],
 [5,'Автоматизированное рабочее место','На посту П4 это компьютер с монитором и программой «Орион Про».','layers','sys/4'],
 [6,'Интегрированная система охраны','«Орион» объединяет охрану, пожарные блоки, двери и питание. События поступают на пульт С2000М.','layers','sys/4'],
 [9,'Программа на посту охраны','Показывает тревоги и хранит журнал событий. Дежурный видит, где и когда сработала система.','layers','sys/4'],
 [12,'Резервированный источник питания','Питает приборы от сети и заряжает аккумуляторы. Когда свет пропадает, питание идёт от батарей.','battery','power/0'],
 [13,'Источник бесперебойного питания','При отключении сети питает компьютер и монитор. Расчётное время работы — 25 ч 36 мин.','battery','power/6'],
 [14,'Аккумуляторная батарея','Накапливает заряд для работы без сети. В проекте семь батарей в РИП и три в ИБП.','battery','power/0'],
 [17,'Шлейф сигнализации','Линия между датчиками и блоком. По её состоянию блок распознаёт тревогу или неисправность.','scheme','sys/0'],
 [22,'Приёмно-контрольный блок','Следит за 20 шлейфами. В проекте два блока работают на охрану и два на пожарную сигнализацию.','shield','slide/3'],
 [23,'Пульт управления','Опрашивает 11 приборов, принимает события и передаёт команды. Работает и при выключенном ПК.','layers','sys/4'],
 [25,'Контроллер доступа','Проверяет права карты и управляет замком. В проекте К1 и К2 обслуживают по две двери.','key','sys/3']
])Object.assign(dict[i],{full,desc,icon,dest});
dict.forEach((v,i)=>defByName.set(normCode(v.name),i));
for(const [alias,id] of Object.entries({'орион':6,'orion':6,'исо':6,'орионпро':9,'orionpro':9,'арм орион про':9,'skud':2,'crel':2,'akb':14,'ibp':13,'ups':13,'rip':12,'шлейф':17,'ипр':29,'кпд':16,'к1':exactIndex('К1'),'к2':exactIndex('К2'),'соуэ':4,'пожарка':1,'мка':109,'ма':109,'нз':55,'но контакт':55,'пс1.8':exactIndex('ПС1.08'),'пс2.8':exactIndex('ПС2.08'),'двери':68,'ц':57,'ю':57,'л':57,'п':57,'рип12':12,'аккумулятор':14,'сигнал':22,'контроллер':25,'считыватель':32,'пульт':23,'заряд':73}))defByName.set(normCode(alias),id);
function directTerms(q){
 let key=normCode(q.toLowerCase().replace(/(?:^что (?:такое|значит)|^как расшифровывается|^что за|^поясни|^объясни|^расшифровка|^расшифруй|^где |это$|\?)/gi,'').trim());
 key=key.replace(/^(?:дверь|комната|помещение|шлейф)(?=[а-я]\d)/,'').replace(/^(о[12]|пс[12])\.([1-9])$/,'$1.0$2').replace(/^(d|l|p|k|c|yu|u|o|ps|ts)(?=\d)/,s=>({d:'д',l:'л',p:'п',k:'к',c:'ц',yu:'ю',u:'ю',o:'о',ps:'пс',ts:'ц'})[s]);
 const ids=[defByName.get(key),...(/^(исо|орион|orion|орионпро|armorionpro|арморионпро)$/.test(key)?[6,9,5]:/^(д|двери|д1д4)$/.test(key)?['Д1','Д2','Д3','Д4'].map(exactIndex):[])];
 return [...new Set(ids.filter(i=>Number.isInteger(i)))];
}
function termRow(i,element='a'){
 const d=dict[i],caption=d.name+' · '+d.full;
 return `<${element} class="result entry" ${element==='a'?`href="#term/${i}"`:''}><span class="pict">${ico(d.icon||'book',19)}</span><span><b>${esc(caption)}</b><small>${esc(d.desc)}</small></span></${element}>`;
}
const hotList=['Д1','Ц2','СКУД','ИСО «Орион»','Орион Про','РИП'].map(exactIndex);
function defGroup(ids,head='Коротко о главном'){
 if(!ids.length)return '';
 return `<section class="panel shortcuts shortList"><h2>${head}</h2><div class="entryGrid">${ids.map(i=>termRow(i)).join('')}</div></section>`;
}
function termChips(){
 return `<div class="chips scrollChips defChips">${['Д1','Д2','Д3','Д4','Ц2','Ю1','СКУД','Орион','Фотон-9','4,7 кОм','РИП','ИБП','АКБ'].map(s=>`<button class="chip" data-lookup="${s}">${s}</button>`).join('')}</div>`;
}
function defButton(group){
 return `<div class="refs">${group.map(i=>`<button class="ev" data-definition="${i}">${ico(dict[i].icon||'book',16)}${esc(dict[i].name)}</button>`).join('')}</div>`;
}
const inlineWords=Array.from(new Set(['кОм','Ом','мА','мкА',...dict.map(o=>o.name).filter(s=>s.length>=2&&s.length<21&&!/[,–]| и |[а-я]{3}/.test(s)), 'Орион Про','Орион','ИПР','ИСО','КПД','Сигнал-20П','Фотон-9','Группа шлейфов','Иволга-Г','Proxy-5MSG'])).sort((a,b)=>b.length-a.length);
const tokenRE=new RegExp('(?<![\\p{L}\\d])(?:'+inlineWords.map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}\\d])','gu');
function inlineGlossary(root){
 if(!root||!document.createTreeWalker)return;
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT), nodes=[];
 while(walk.nextNode()){
  const el=walk.currentNode.parentElement;
  if(el.closest('a,button,summary,h1,h2,h3,select,.aperture,.result,.roomKey,.equation,.roomAbbr,script,style,.ledger,.compactSpeech,.specificSpeech'))continue;
  if(el.closest('p,.direction,.flow,.note,.copy,.roomrow,.quizAnswer,.hint,.step,.tech'))nodes.push(walk.currentNode);
 }
 for(const node of nodes){
  const txt=node.nodeValue,frag=document.createDocumentFragment();let pos=0;
  for(const m of txt.matchAll(tokenRE)){
   const id=m[0], n=exactIndex(id);if(n==null)continue;
   const a=document.createElement('button');a.className='termTap';a.type='button';a.dataset.definition=n;
   a.textContent=id;a.setAttribute('aria-label',id+' · '+dict[n].full);
   frag.append(txt.slice(pos,m.index),a);pos=m.index+id.length;
  }
  if(pos){frag.append(txt.slice(pos));node.replaceWith(frag)}
 }
}
function definitionPopup(i){
 const d=dict[i],dlg=$('#definition');if(!d)return;
 const scope=scopeTerm(d);
 dlg.innerHTML=`<div class="between"><div class="overline">${esc(d.cat)}</div><button class="icoBtn" aria-label="Закрыть" data-close>${ico('close')}</button></div><div class="shortList">${termRow(i,'div')}</div>${refs(d.pages,scope)}<div class="flex">${btn('term/'+i,'Подробнее','book')}${d.dest?btn(d.dest,d.dest.startsWith('room/')?'На плане':'Открыть раздел','right'):''}</div>`;
 if(!dlg.open)dlg.showModal();
}
document.addEventListener('click',event=>{
 const el=event.target.closest('button,a');if(!el)return;
 if(el.dataset.definition!==undefined)definitionPopup(+el.dataset.definition);
 if(el.dataset.lookup!==undefined&&$('#local')){$('#local').value=el.dataset.lookup;filters[section]=0;$$('[data-filter]').forEach(x=>x.classList.toggle('sel',x.dataset.filter==='0'));collection();$('#local').scrollIntoView({block:'center'})}
 if(el.closest('#definition')&&(el.tagName==='A'||el.hasAttribute('data-close')||el.dataset.photo))$('#definition').close();
});

function scopeTerm(d){
 const name=d.name, rm=d.dest?.startsWith('room/')?d.dest.split('/')[1]:null;
 const scope='r'+(rm||name);
 const key='code'+name;
 const setBox=(page,x,y,w,h,caption)=>{
  anchors[key+'.'+page]=[x,y,w,h,caption,d.desc,''];
 };
 if(/^Д[1-4]$/.test(name)){
  setBox(21,13.4,33.34+(Number(name[1])-1)*2.8,78,2.52,'Таблица 14 · '+name);
 }else if(/^К[12]$/.test(name)){
  setBox(21,13.4,33.34+(Number(name[1])-1)*5.6,78,5.3,'Таблица 14 · '+name);
 }
 if(/^(О|ПС|К)[12]$/.test(name))setBox(8,13.6,name[0]==='О'?33.06:name[0]==='К'?38.42:35.76,65,2.4,'Таблица 2 · '+name);
 const m=/^(О|ПС)([12])\.(\d{2})$/.exec(name);
 if(m){
  const fire=m[1]==='ПС', id=Number(m[3]),row=Math.min(19,id)-(fire||id<14?0:1);
  setBox(fire?16:11,m[2]==='1'?23:58,29.8+(row-1)*2.305,34,2.22,'Таблица '+(fire?'9':'5')+' · '+name);
 }
 for(const p of d.pages)if(!anchors[key+'.'+p]&&anchors[scope+'.'+p])anchors[key+'.'+p]=anchors[scope+'.'+p];
 return key;
}
