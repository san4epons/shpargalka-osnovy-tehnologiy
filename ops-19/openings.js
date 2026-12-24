
'use strict';
const openingDoors=[
 [90,76],[90,141],[90,209],[115,63],[115,106],[115,141],[115,170],
 [652,66],[652,107],[652,143],[652,178],[670,66],[670,142],[670,213],
 [243,233],[276,233],[315,233],[351,233],[386,233],[418,233],[459,233],[491,233],[541,232],
 [48,251],[159,251],[198,251],[269,251],[377,251],[414,251],[488,251],[524,251],[596,251],[667,251],
 [140,217],[620,213],[640,66]
];
const openingWindows=[
 ...[79,116,156,194,229,269,309,346,381,416,451,494,530,563,600,637,672].map(x=>[x,313]),
 ...[67,104,139,175,209,241,271].flatMap(y=>[[30,y],[726,y]]),
 ...[71,105,137,633,663,693].map(x=>[x,52]),
 ...[64,104,141,178].flatMap(y=>[[172,y],[597,y]]),
 ...[277,315,355,386,422,460,498].map(x=>[x,171]),
 ...[197,235,536,573].map(x=>[x,197])
];
function openingPlan(n){
 const doors=openingDoors.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.6" fill="#ad3908" stroke="white" stroke-width="1.4"/>`).join('');
 const windows=openingWindows.map(([x,y])=>`<rect x="${x-5}" y="${y-5}" width="10" height="10" fill="#1747d3" stroke="white" stroke-width="1.2"/>`).join('');
 return `<section class="panel aperture" data-mode="${n===50?'windows':n===51?'doors':'both'}">
  <div class="apertureHead"><h2>Подсчёт по плану 4-МД-7</h2><button class="act" type="button" aria-pressed="false" data-enlarge-plan>${ico('zoom',17)}<span>Крупнее</span></button></div>
  <div class="openScroll"><div class="openLayer"><img src="assets/fig6.webp" alt="План этажа, приложение к заданию 4-МД-7"><svg viewBox="0 0 759 382" aria-label="Разметка 36 дверей, 56 окон и спорного прохода" role="img"><g class="doorMarks">${doors}<circle cx="688" cy="86" r="8" fill="#fff" stroke="#8127af" stroke-width="2"/><text x="688" y="91" font-size="14" font-weight="700" fill="#8127af" text-anchor="middle">?</text></g><g class="winMarks">${windows}</g></svg></div></div>
  <div class="openTabs" role="group" aria-label="Выделить на плане">${[['both','Все'],['doors','Двери · 36'],['windows','Окна · 56']].map(([key,title])=>`<button data-plan-mode="${key}" aria-pressed="${key===(n===50?'windows':n===51?'doors':'both')}" type="button">${title}</button>`).join('')}</div>
  <div class="openCount">
   <div class="small">Каждая метка обозначает проём. Знак вопроса между П5 и П6 отмечает возможную дверь. Дверцы кабинок санузлов в расчёт не входят.</div>
   <div class="openSetting"><label><input type="checkbox" id="moreDoor"> Считать дверь П5–П6</label><label>Открывающихся оконных створок <input type="number" id="movingParts" value="56" min="0" max="999" inputmode="numeric" step="1"></label></div>
   <div class="openSummary" id="projected" aria-live="polite">${openingStats(36,56)}</div>
   <div class="small">По умолчанию одна подвижная створка на проём. Измените число створок для проверки. Этот расчёт не меняет сданную работу.</div>
   <div class="refs">${btn('qa/'+(n===57?58:57),n===57?'По одному входу на проём':'Хватит ли двух блоков?')}${ref(6,'План')}${ref(11,'Входы')}</div>
  </div></section>`;
}
function openingStats(doors,windows){
 const total=doors+windows,loops=30+total,units=Math.ceil(loops/20);
 return `<strong>${doors} + ${windows} = ${total} для охраны</strong><div>С отдельными контактами СКУД <b>${total} + 4 = ${total+4}</b></div><div>Если каждую створку вывести отдельно, вместе с движением нужно <b>30 + ${total} = ${loops}</b> входов. Блоков охраны по 20 входов потребуется <b>${units}</b>.</div>`;
}
function oralHelp(n){
 if(n===99)return '<div class="refs"><a class="ev" href="#qa/83">Ёмкости батарей</a><a class="ev" href="#qa/84">Почему 100 А·ч?</a></div>';
 if(n===97||n===98)return '<div class="refs"><a class="ev" href="#qa/'+(n===97?'98">Какая у нас охрана?':'97">Как работает Д3?')+'</a><a class="ev" href="#talk/6">Двери на схеме</a></div>';
 if(n>=91)return '<div class="refs">'+[[91,'Кто сетевой контроллер?'],[92,'Что в варианте 19?'],[93,'Пункт 4'],[94,'Почему четыре двери?']].filter(([i])=>i!==n).map(([i,title])=>btn('qa/'+i,title,'questions')).join('')+btn('talk/'+qaList[n-1][3],'К речи','mic')+'</div>';
 if(lineQuestions.includes(n))return '<div class="refs">'+[[88,'Почему выбрал'],[89,'Отличие от адресной'],[90,'Что значит ПС2.08']].filter(([i])=>i!==n).map(([i,title])=>btn('qa/'+i,title,'questions')).join('')+btn('talk/5','Речь к слайду 5','mic')+'</div>';
 if([49,50,51,52,57,58,59].includes(n))return openingPlan(n);
 if(n===65||n===66)return `<div class="refs">${btn('room/Л4','Л4 · санузел')}${btn('room/П1','П1 · санузел')}${btn('rooms','План этажа','rooms')}</div>`;
 if([68,69,73,74,75,76,77].includes(n))return `<div class="refs">${btn('qa/'+(n===73?69:73),n===73?'Сколько нужно контроллеров?':'Почему нет турникета?')}${btn('scheme/2','Четыре двери','key')}</div>`;
 return '';
}
function oralShortcuts(){
 return `<nav class="oralJump" aria-label="Быстрые ответы">${[[49,'rooms','Все проёмы'],[57,'layers','Два блока'],[65,'book','Санузлы'],[73,'key','Турникет']].map(([n,ic,text])=>`<a href="#qa/${n}">${ico(ic,18)}${text}</a>`).join('')}</nav>`;
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button'),box=b?.closest('.aperture');
 if(!box)return;
 if(b.dataset.planMode){
  box.dataset.mode=b.dataset.planMode;
  box.querySelectorAll('[data-plan-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 }
 if(b.hasAttribute('data-enlarge-plan')){
  const big=box.classList.toggle('openBig');
  b.querySelector('span').textContent=big?'По ширине':'Крупнее';
  b.setAttribute('aria-pressed',String(big));
 }
});
document.addEventListener('input',ev=>{
 if(!['movingParts','moreDoor'].includes(ev.target.id))return;
 const count=$('#movingParts').valueAsNumber;
 const extra=$('#moreDoor').checked,box=ev.target.closest('.aperture');
 box.querySelector('[data-plan-mode="doors"]').textContent='Двери · '+(36+Number(extra));
 box.querySelector('.doorMarks circle:last-of-type').setAttribute('fill',extra?'#ad3908':'#fff');
 box.querySelector('.doorMarks text').setAttribute('fill',extra?'#fff':'#8127af');
 $('#projected').innerHTML=Number.isInteger(count)&&count>=0&&count<=999?openingStats(36+Number($('#moreDoor').checked),count):'Введите целое число створок от 0 до 999.';
});

