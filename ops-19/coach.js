
'use strict';
const linkedScheme=[null,null,null,0,1,2,5,3,4,null,null];
const sectionTerms=[
 ['ООО','ОПС','СКУД','ИСО «Орион»'],
 ['Ц2','Ю1','Ю5','П4','Ц4','Л4','П1','Л, П, Ц, Ю'],
 ['ИСО «Орион»','Орион Про','АРМ','С2000М','С2000-ПИ','RS-485','RS-232','Сигнал-20П'],
 ['Фотон-9','ИО 102-26','Группа шлейфов','ШС','О1','О2','О1.08','О1.17','Оконечный резистор','Ом и кОм'],
 ['ПС','ИП 212-141','ИПР 513-3М','Иволга-Г','Молния М-1224','ПС1','ПС2','ПС1.08','СОУЭ','Алгоритм B'],
 ['Д1','Д2','Д3','Д4','К1','К2','СКУД','С2000-2','Proxy-5MSG','ИО 102-26','ML-180K','Кнопка выхода','Аварийный разблокиратор'],
 ['Д1','Д2','Д3','Д4','ПС1','ПС2','DDR-30G-12','Сухой контакт','ML-180K','Аварийный разблокиратор'],
 ['РИП','АКБ','АБ 1226К','Фотон-9','Сигнал-20П','FU1–FU4','А·ч','Собственный ток','Нагрузка на АКБ'],
 ['ИБП','РИП','АКБ','КПД, η','SR1101L','АБ 12100С','Вт','Вт·ч','А·ч','ПК'],
 ['К и Р в смете','РИП','ИБП','АБ 12100С','Орион Про'],
 ['ОПС','СКУД','СОУЭ','RS-485','АКБ']
];
if(exactIndex('ООО')===undefined){
 addDefinition('ООО','Общество с ограниченной ответственностью','«Северный чертёж» — условное название проектного бюро. Здесь сотрудники работают над инженерными системами зданий.','rooms','rooms',[1,5,6],'Системы');
 defByName.set('ооо',dict.length-1);
}
Object.assign(dict[115],{full:'Единицы сопротивления',desc:'4,7 кОм (килоома) = 4 700 Ом (ом). В проекте это сопротивление резистора в конце шлейфа.',aliases:'ом килоом килоома ком 4,7 ком единицы как читать сопротивление'});
Object.assign(dict[51],{desc:'Резистор 4,7 кОм (килоома) ставят в конце шлейфа. Так блок контролирует линию по всей длине.'});
for(const k of ['ком','килоома','килоом','4,7ком','4,7 килоома','ом'])defByName.set(normCode(k),115);
const readAnywhere=['4,7 кОм (килоома)','4 700 Ом (ом)','12 В (вольт)','90 Вт (ватт)','15 мА (миллиампер)','1,455 А (ампера)','1,955 А (ампера)','0,5 А (ампера)','26 А·ч (ампер-часов)','46,09 А·ч (ампер-часа)','52 А·ч (ампер-часа)','2 304 Вт·ч (ватт-часа)','100 А·ч (ампер-часов)','25,6 ч (часа)','80 % (процентов)','6,4 м (метра)','95 дБ (децибел)'];
const labelsBySlide=[1,2,3,4,5,6,7,8,9,10,11].map(n=>sectionTerms[n-1].map(exactIndex).filter(n=>n!==undefined));
const hintTitles={ask:'Вопросы',dict:'Термины',why:'Схема',battery:'Питание',read:'Единицы'};
function miniUnits(arr){
 return `<div class="readList">${arr.map(str=>{
  const split=str.indexOf(' (');
  return `<span><b>${esc(str.slice(0,split))}</b> ${esc(str.slice(split+1))}</span>`;
 }).join('')}</div>`;
}
function hintNav(n,active=''){
 return `<div class="aidNav">${Object.entries(hintTitles).filter(([k,v])=>k!=='why'||linkedScheme[n-1]!=null).map(([k,v])=>`<button data-aid="${k}" data-aidslide="${n}" class="${k===active?'active':''}">${v}</button>`).join('')}</div>`;
}
function quickQA(n){
 const prompt=[...(oralQuick[n]||[]).map(id=>qaList[id-1].slice(0,2)),...data.slides[n-1].quick];
 if(n===8)prompt.push(['Почему на схеме 0,65 А на блок, а в дежурстве 0,4 А?', 'Для часа тревоги я заложил по 0,25 А запаса на каждый блок. Поэтому 0,4 + 0,25 = 0,65 А, а общая прибавка составляет 0,5 А.']);
 return prompt.map(([q,a])=>`<div class="aidAnswer"><b>${esc(q)}</b><p>${esc(a)}</p></div>`).join('');
}
function atAGlance(n){
 return `<div class="shortList glossList">${labelsBySlide[n-1].map(i=>termRow(i)).join('')}</div>`;
}
function keyRead(n){
 const cur=data.slides[n-1].read;
 return `<section class="readingUnits"><h3>Как прочитать</h3>${miniUnits(cur)}</section>`;
}
function openAid(n,key){
 const dlg=$('#aid'),s=data.slides[n-1],m=linkedScheme[n-1];
 let body='',h='';
 if(key==='dict'){
  h='Обозначения на слайде';body=atAGlance(n);
 }else if(key==='read'){
  h='Как прочитать единицы';body=miniUnits([...new Set([...s.read,...readAnywhere])]);
 }else if(key==='battery'){
  h='Как я посчитал нагрузку';
  body=`<div class="aidAnswer"><b>1. Сложил токи охраны</b><p>Два блока по 400 мА, 39 датчиков по 15 мА и сам источник 70 мА.</p><div class="equation">800 + 585 + 70 = 1 455 мА = 1,455 А</div><p>На час тревоги добавил 0,5 А запаса и получил 1,955 А.</p>${ref(31,'Токи','s1.2')}</div>
  <div class="aidAnswer"><b>2. Выбрал батареи</b><p>За 24 ч дежурства и час тревоги охрана расходует 36,875 А·ч. В расчёте доступно 80 % ёмкости.</p><div class="equation">(24 × 1,455 + 1 × 1,955) / 0,8 ≈ 46,09 А·ч</div><p>Поэтому выбрал две батареи по 26 А·ч. Вместе 52 А·ч. Охрана проработает около 28 ч 15 мин.</p>${ref(31,'Ёмкость','s1.4')}</div>
  <div class="aidAnswer"><b>3. Нашёл минимальное время</b><p>У шести ветвей разное время работы. Первым разрядится ИБП компьютера. Три батареи по 12 В и 100 А·ч дают 36 В при ёмкости 100 А·ч.</p><div class="equation">36 В × 100 А·ч × 0,8 × 0,8 = 2 304 Вт·ч<br>2 304 Вт·ч / 90 Вт = 25,6 ч</div><p>0,6 × 60 = 36 минут. Итого 25 ч 36 мин. Мощность 90 Вт принята для расчёта.</p>${refs([[34,'Компьютер'],[35,'Все ветви']],'p6')}</div>${miniUnits(['12 В (вольт)','90 Вт (ватт)','26 А·ч (ампер-часов)'])}`;
 }else if(key==='why'&&m!=null){
  h='Схема '+data.schemes[m].letter+' · почему так';
  body=`<div class="devices">${deviceNotes[m].map((d,j)=>deviceCard(m,j)).join('')}</div>`;
 }else{
  h='Если спросят на защите';
  body=(oralQuick[n]?'<div class="oralLinks">'+oralQuick[n].map(id=>'<a href="#qa/'+id+'">'+esc(qaList[id-1][0])+'</a>').join('')+'</div>':'')+quickQA(n)+`<div class="aidAnswer"><b>Датчики и обозначения</b>${defButton([26,27,28,29,exactIndex('Группа шлейфов'),115])}</div>`;
 }
 dlg.innerHTML=`<div class="aidHead"><div class="between"><div class="overline">Слайд ${n} из 11</div><button class="act" data-dismiss>К речи ${ico('close',18)}</button></div>${hintNav(n,key)}</div><section class="aidBody"><h2>${h}</h2>${body}</section>`;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
}
document.addEventListener('click',ev=>{
 const el=ev.target.closest('button,a');
 if(!el)return;
 if(el.dataset.aid)openAid(+el.dataset.aidslide,el.dataset.aid);
 if(el.hasAttribute('data-dismiss')||(el.tagName==='A'&&el.closest('#aid')))$('#aid').close();
});
mapSlides[0][0]='ООО «Северный чертёж» проектирует инженерные системы зданий. В офисе нужно защитить документацию и разделить доступ сотрудников и посетителей.';
mapSlides[6][0]='Две ветви питают по две двери. Пожарный сигнал любого блока снимает питание всех замков. Пульт и компьютер для этого не нужны.';
mapSlides[0][1]=[[5,'Чем занимается бюро'],[1,'Титул'],[2,'Задание']];
mapSlides[6][1]=[[50,'Схема Е'],[24,'Разблокировка'],[19,'Контакты'],[29,'Напряжение'],[33,'Ток замков']];
for(const [i,n] of linkedScheme.entries()){
 if(n==null) continue;
 const p=n+45;
 mapSlides[i][1].sort(([a],[b])=>Number(b===p)-Number(a===p));
 const refsLinked=mapSlides[i][2];if(!refsLinked.includes(n))refsLinked.unshift(n);
}


Object.assign(data.slides[5],{
 cue:'Покажите оба входа на этаж и объясните выбор дверей с контролем доступа.',
 speech:[
 'Я защищаю один офисный этаж. Входы с обеих лестниц уже контролируются по карте. Посетителей встречает и сопровождает сотрудник. В задании нет требования пропускать людей строго по одному. Поэтому я не предусмотрел отдельную проходную с турникетами.',
 'К1 управляет дверью Д1 у основной лестницы и Д2 на посту охраны. К2 отвечает за запасной вход Д3 и щитовую Д4. Это два контроллера С2000-2.',
 'Считыватель передаёт код карты контроллеру. Тот сверяет права и расписание, при разрешении снимает питание с замка и по контакту проверяет закрытие двери. Выход по кнопке. Пульт С2000М на посту собирает события.'
 ]
});
mapSlides[5][0]='Вход на этаж с обеих лестниц по карте. Гостей сопровождают. Отдельная проходная с турникетами для этого режима не требуется.';
if(!mapSlides[5][1].some(v=>v[0]===6))mapSlides[5][1].push([6,'Посетители и пост охраны']);
