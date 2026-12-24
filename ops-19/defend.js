
'use strict';
icons.download='M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4';
icons.check='M5 12l4 4 10-10';
icons.repeat='M3 11a9 9 0 1 1 2.6 7M3 4v7h7';
icons.training='M4 4h16v12H4Z M8 21l4-5 4 5 M8 10l3 2 5-5';
icons.pause='M8 5v14M16 5v14';
const pageLinksFiles=()=>'<a class="act" href="#files">Файлы</a>';
const studyLinks=[['talk','mic','Речь'],['practice','training','Тренировка'],['files','download','Файлы']];
function studyStrip(){
 return `<nav class="studyStrip" aria-label="Подготовка к защите">${studyLinks.map(([id,ic,title])=>`<a href="#${id}">${ico(ic,20)}<span>${title}</span></a>`).join('')}</nav>`
}
const resources=[
 ['Презентация','11 слайдов, крупные схемы и заметки к выступлению.','slides','slides','Презентация','pptx','pdf'],
 ['Речь по слайдам','Текст выступления, подсказки для показа и страницы работы.','mic','talk','Речь_по_слайдам','docx','pdf'],
 ['Вопросы и ответы','48 вопросов в файлах. Ещё 42 с разбором проекта доступны в разделе «Вопросы» на сайте.','questions','answers','Вопросы_и_ответы','docx','pdf'],
 ['Для телефона','Речь на 11 слайдов, чтение единиц, подсказки и 48 вопросов. Открывается без интернета после скачивания.','book','speech','Защита_для_телефона','pdf'],
 ['Курсовая работа','Полная версия с титульным листом, заданием и шестью схемами. 50 страниц.','file','course','Курсовая','docx','pdf'],
 ['Страницы для замены','Только листы 1, 5, 6, 7 и 41. Сохранены исходная нумерация, рамки и сноски.','repeat','changes','Листы_1_5-7_41','docx','pdf']
];
function downloads(r){
 const [title,desc,icon,stem,fn,...exts]=r;
 return `<article class="panel pad filecard"><div class="flex">${pict(icon)}<h2>${title}</h2></div><p>${desc}</p><div class="actions">${exts.map(ext=>`<a class="btn" aria-label="${title} · Скачать ${ext.toUpperCase()}" href="${stem}.${ext}?v=9" download="Носов_19_${fn}.${ext}">${ico('download',17)}${ext.toUpperCase()}</a>`).join('')}<a class="act" href="${stem}.pdf?v=9" target="_blank" rel="noopener">Открыть PDF ${ico('right',15)}</a></div></article>`;
}
function filePage(){
 return head('Файлы к защите','ООО «Северный чертёж» · Носов Александр Александрович · 4-МД-7 · Вариант 19')+
 `<div class="panel pad between" style="margin-bottom:16px"><div><h2>Листы для перепечатки</h2><p>Титульный лист и страницы 5, 6, 7, 41</p></div><div class="flex"><a class="btn primary" href="changes.docx" download="Nosov_19_1_5-7_41.docx">Скачать Word</a><a class="btn" href="print.html">Посмотреть 5 листов</a><a class="act" href="print.html#intro">Где название бюро</a></div></div><div class="grid2">${resources.map(downloads).join('')}</div>`;
}
let timebank=0,clockStart=null,timerInterval=null;
function elapsedTime(){
 return timebank+(clockStart===null?0:Date.now()-clockStart);
}
function stopTime(){
 if(clockStart===null)return;
 timebank=elapsedTime();clockStart=null;clearInterval(timerInterval);
}
function updateTime(){
 const display=$('#clocktext');if(!display)return;
 const sec=Math.floor(elapsedTime()/1000);
 display.textContent=[Math.floor(sec/60),sec%60].map(i=>String(i).padStart(2,'0')).join(':');
}
function clockControls(){
 if(!$('#clockcontrols'))return;
 const running=clockStart!==null;
 $('#clockcontrols').innerHTML=`<div class="counter">${ico('clock',18)}<span id="clocktext">00:00</span></div><button class="btn" data-time="play">${running?'Пауза':timebank?'Продолжить':'Старт'}</button><button class="icoBtn" aria-label="Сбросить секундомер" title="Сбросить секундомер" data-time="reset">${ico('repeat',17)}</button>`;
 updateTime();
}
function talkPage(n){
 const slide=data.slides[n-1], scale=get('talkSizeV12',18);
 const refsArr=mapSlides[n-1][1];
 set('talkPos',n);
 return `<section class="talkWrap">
 <div class="between"><a class="act" href="#slide/${n}">${ico('left',16)}К слайду</a><a class="act" href="#talk/short">Речь на 2–3 минуты</a><a href="#files" class="act">${ico('download',17)}Файлы</a></div>
 <div class="talkNav"><div class="meter" aria-label="Слайды">${data.slides.map((s,i)=>`<a class="${i+1===n?'current':''}" ${i+1===n?'aria-current="step"':''} aria-label="Перейти к слайду ${i+1}" href="#talk/${i+1}">${i+1}</a>`).join('')}</div>
 <div class="between"><div id="clockcontrols"></div><div class="flex zoomfont"><button type="button" class="icoBtn" data-size="-2" aria-label="Уменьшить шрифт">А−</button><button type="button" class="icoBtn" data-size="2" aria-label="Увеличить шрифт">А+</button></div></div>${hintNav(n)}</div>
 <article class="panel pad">
 <div class="between"><span class="overline">Слайд ${n} из 11 · ${slide.time}</span><button class="act" data-photo="slides/${n}">${ico('slides',17)}Показать</button></div>
 <h1>${slide.title}</h1>
 ${presentationDetails[n]?speechPreview(n):slide.cue?`<div class="direction">${slide.cue}</div>`:''}
 ${linkedScheme[n-1]!=null?`<button class="act" style="margin-bottom:12px" data-aid="why" data-aidslide="${n}">${ico("scheme",17)} Почему так расставлены приборы</button>`:''}
 <div id="spoken" style="font-size:${Number(scale)}px">${n===4?detailedGuardSpeech():n===5?detailedFireSpeech():slide.speech.map(t=>`<p>${t}</p>`).join('')}</div>
 ${keyRead(n)}
 <div class="between talkActions">${n>1?btn('talk/'+(n-1),'Назад','left'):'<span></span>'}${n<11?`<a href="#talk/${n+1}" class="btn primary">Слайд ${n+1}${ico('right',17)}</a>`:`<button class="btn primary" data-complete>Завершить</button>`}</div>
 <div id="talkResult" role="status"></div>
 </article>
 <div class="stack"><section class="panel pad"><h3>Короткие ответы</h3>${quickQA(n)}</section><section class="panel pad"><h3>Что означают обозначения</h3>${atAGlance(n)}</section><div class="panel pad"><h3>В курсовой</h3>${refs(refsArr,"t"+n)}</div>
 ${fold('Вопросы по слайду',[...new Set([...mapSlides[n-1][3],...qaList.flatMap((x,j)=>x[3]===n?[j+1]:[])])].map(qaItem).join(''))}
 ${n>1?'<a class="act" href="#talk/1">К началу речи</a>':''}</div></section>`;
}
function lastTalk(){let n=Number(get('talkPos',1));return Number.isInteger(n)&&n>=1&&n<=11?n:1}
const answerMarks=get('marks',{});
const qNumbers=qaList.map((_,i)=>i+1);
const quizModes=[
 ['focus','Главное',[46,47,48,41,42,43,44,45,38,22]],
 ['new','Датчики, проёмы и СКУД',qNumbers.filter(n=>n>48)],
 ['power','Питание',qNumbers.filter(n=>[8,9].includes(qaList[n-1][3]))],
 ['systems','Системы',qNumbers.filter(n=>[3,4,5,6,7].includes(qaList[n-1][3]))],
 ['all','Все вопросы',qNumbers],
 ['review','Повторить',[]]
];
let quiz=null;
function progressSummary(){
 const known=qNumbers.filter(n=>answerMarks[n]===1).length, todo=qNumbers.filter(n=>answerMarks[n]===2).length;
 return `<section class="panel pad"><div class="between"><h2>Подготовка к защите</h2><strong class="blue">${known} / ${qNumbers.length}</strong></div><div class="progressbar"><i style="width:${100*known/qNumbers.length}%"></i><b style="width:${100*todo/qNumbers.length}%"></b></div><div class="stats"><span>Знаю <b>${known}</b></span><span>Повторить <b>${todo}</b></span><span>Осталось <b>${qNumbers.length-known-todo}</b></span></div></section>`;
}
function quizScreen(){
 const review=qNumbers.filter(n=>answerMarks[n]===2);
 quizModes.at(-1)[2]=review;
 let out='';
 if(!quiz){
  out=`${progressSummary()}<section class="panel"><div class="panelHd"><h2>Выберите тему</h2></div>${quizModes.map(([id,t,list])=>`<button class="item" data-quiz="${id}" ${!list.length?'disabled':''}>${ico(id==='review'?'repeat':id==='power'?'battery':id==='systems'?'layers':id==='all'?'book':'training',20,'qicon')}<span class="t">${t}</span><small>${list.length}</small>${chev}</button>`).join('')}</section>
  <div class="small">Ответьте вслух и сверьтесь с подсказкой. Отметьте вопросы, которые хочется повторить. Отметки сохраняются в этом браузере.</div>`;
 }else if(quiz.pos===quiz.ids.length){
  const remaining=quiz.ids.filter(n=>answerMarks[n]===2);
  out=`<article class="panel pad stack"><div class="overline">${quiz.title} · Итог</div><h2>Знаю ${quiz.ids.length-remaining.length} из ${quiz.ids.length}</h2><p>${remaining.length?'Остались вопросы для повторения.':'Все вопросы в этом наборе пройдены.'}</p><div class="flex">${remaining.length?'<button class="btn primary" data-quiz="retry">Повторить отмеченные</button>':''}<button class="btn" data-quiz="menu">Выбрать тему</button></div></article>${progressSummary()}${remaining.length?`<div class="panel">${remaining.map(qaItem).join('')}</div>`:''}`;
 }else{
  const n=quiz.ids[quiz.pos], [q,a,pp,sl]=qaList[n-1];
  out=`<article class="panel pad"><div class="between"><b class="blue">${quiz.title} · ${quiz.pos+1} из ${quiz.ids.length}</b><button class="act" data-quiz="menu">К темам</button></div>
  <div class="progressbar"><i style="width:${100*quiz.pos/quiz.ids.length}%"></i></div>
  <div class="between"><span class="overline">Вопрос ${n} · Слайд ${sl}</span>${bookmark('qa/'+n)}</div>
  <h2 class="quizQ">${q}</h2>
  ${!quiz.open?'<button class="btn primary reveal" data-quiz="show">Показать ответ</button>':
  `<div class="note green answerCard">${a}${oralEvidence(n)}</div><div class="quizActions"><button class="btn" data-quiz="repeat">${ico('repeat',16)}Повторить</button><button class="btn primary" data-quiz="know">${ico('check',18)}Знаю</button></div>
  <div class="refs"><button class="ev" data-photo="slides/${sl}">${ico('slides',16)}Слайд ${sl}</button>${pp.map(p=>ref(p)).join('')}</div>`}</article>`;
 }
 return `<div class="reading">${head('Тренировка','Возможные вопросы Морозова С. К.',btn('questions','Все ответы','book'))}<div class="stack" id="quizMain">${out}</div></div>`;
}
function quizAction(id){
 const mode=quizModes.find(a=>a[0]===id);
 if(mode && mode[2].length){
  const ids=mode[2].slice();
  if(id!=='focus')for(let j=ids.length-1;j>0;j--){let i=Math.floor(Math.random()*(j+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
  quiz={title:mode[1],ids,pos:0,open:false};
 }else if(id==='menu')quiz=null;
 else if(id==='show'&&quiz)quiz.open=true;
 else if(id==='retry'&&quiz)quiz={title:'Повторение',ids:quiz.ids.filter(n=>answerMarks[n]===2),pos:0,open:false};
 else if(['repeat','know'].includes(id)&&quiz?.open){
  answerMarks[quiz.ids[quiz.pos]]=id==='know'?1:2;set('marks',answerMarks);quiz.open=false;quiz.pos++;
 }
 $('#main').innerHTML=quizScreen();inlineGlossary($('#main'));
 if(id!=='show')window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');if(!el)return;
 const d=el.dataset;
 if(d.quiz)quizAction(d.quiz);
 if(d.time==='play'){
  if(clockStart===null){clockStart=Date.now();timerInterval=setInterval(updateTime,300)}else stopTime();
  clockControls();
 }
 if(d.time==='reset'){stopTime();timebank=0;clockControls();const tr=$('#talkResult');if(tr)tr.innerHTML=''}
 if(d.complete!==undefined){
  stopTime();clockControls();const t=$('#clocktext').textContent;
  $('#talkResult').innerHTML=`<div class="note green"><strong>${timebank?'Время выступления '+t:'Все 11 слайдов пройдены'}</strong><div class="flex">${btn('practice','К вопросам','training')}<button class="btn" data-begin>Сначала</button></div></div>`;
  $('#talkResult').scrollIntoView({block:'nearest'});
 }
 if(d.begin!==undefined){stopTime();timebank=0;if(!arg||arg==='short'){clockControls();$('#talkResult').innerHTML='';window.scrollTo(0,0)}else location.hash='talk/1'}
 if(d.size){
  let newSize=Math.min(32,Math.max(16,Number(get('talkSizeV12',18))+Number(d.size)));
  set('talkSizeV12',newSize);$('#spoken').style.fontSize=newSize+'px';notify('Размер текста '+newSize+' px')
 }
 if(d.suggest){$('#query').value=d.suggest;searchItems();$('#query').focus()}
});
document.addEventListener('keydown',e=>{
 if(section!=='talk'||!arg||arg==='short'||e.target.matches('input,select,textarea')||document.querySelector('dialog[open]'))return;
 const n=lastTalk();if(e.key==='ArrowRight'&&n<11)location.hash='talk/'+(n+1);
 if(e.key==='ArrowLeft'&&n>1)location.hash='talk/'+(n-1);
});

