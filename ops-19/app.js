
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const icons={
 home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z',
 slides:'M2 4h20M4 4v13h16V4M12 17v4M8 21h8M8 12l3-3 2 2 3-3',
 shield:'M12 2l8.4 3.4v6c0 5-3.8 8.6-8.4 10.6-4.6-2-8.4-5.6-8.4-10.6v-6ZM8.5 11.5l2.5 2.6 4.7-5',
 layers:'M12 3 2 8l10 5 10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
 rooms:'M3 3h18v18H3zM10 3v9h4M10 21v-4M3 12h4M17 12h4',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
 battery:'M3 6.5h15a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 16V8A1.5 1.5 0 0 1 3 6.5ZM22 10v4M11 9l-3 3h5l-3 3',
 wallet:'M20 6H5a2 2 0 0 1-.4-4H18v4M3 4v14a2 2 0 0 0 2 2h15V6M21 10h-5a2.5 2.5 0 0 0 0 5h5z',
 bookmark:'M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z',
 book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14',
 questions:'M21 11.5a9 9 0 0 1-9 9H4l1.5-3a9 9 0 1 1 15.5-6ZM9.7 9a2.4 2.4 0 1 1 3.6 2c-1 .6-1.3 1-1.3 2M12 16h.01',
 menu:'M3 6h18M3 12h18M3 18h18',
 q:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9.5 9.5a2.5 2.5 0 1 1 3.7 2.2c-1 .6-1.2 1-1.2 1.9M12 17h.01',
 file:'M14 2H5v20h14V7ZM14 2v6h5M9 12h6M9 16h6',
 left:'M14.5 5 7.5 12l7 7',right:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',close:'M5 5l14 14M19 5 5 19',
 play:'M7 4v16l13-8Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6M18.4 18.4 20 20M4 20l1.6-1.6M18.4 5.6 20 4',
 moon:'M20.9 14.5A9.2 9.2 0 1 1 9.5 3.1a7.9 7.9 0 0 0 11.4 11.4Z',
 fire:'M12 22c-4.5 0-7.5-3.1-7.5-7.6 0-2.1 1-4.9 3.2-7.2.3 2 1.1 3.2 2.1 3.7C12 8.5 13 5 12 2c5.8 3.3 8 8.4 8 12.4C20 18.9 16.3 22 12 22ZM9 21c-1-2 .4-4.3 3.1-6.6 2 1.6 3.8 4 3 6.4',
 sound:'M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14',
 key:'M16 3a5.5 5.5 0 1 1-2 10.6L11 17H8v3H3v-4l7.5-7.5A5.5 5.5 0 0 1 16 3ZM17 7h.01',
 screen:'M2 4h20v13H2ZM12 17v4M8 21h8',
 scheme:'M9 2h6v5H9ZM2 16h6v5H2Zm14 0h6v5h-6ZM12 7v5M5 16v-4h14v4',
 zoom:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5M7 10.5h7M10.5 7v7',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',fit:'M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5',
 mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 11a7 7 0 1 0 14 0M12 18v4M9 22h6',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
};
const ico=(k,n=20,cls='')=>`<svg class="${cls}" width="${n}" height="${n}" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]||icons.book}"/></svg>`;
const chev=ico('right',17,'chev'), pict=(i,c='')=>`<span class="pict ${c}">${ico(i,24)}</span>`;
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const num=(x,places=0)=>Number(x).toLocaleString('ru-RU',{minimumFractionDigits:places,maximumFractionDigits:places}),rub=x=>num(x)+' ₽';
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('ops19:'+k))??d}catch{return d}},set=(k,v)=>{try{localStorage.setItem('ops19:'+k,JSON.stringify(v))}catch{}};
let dark=get('dark',false), saved=get('saved',[]), path='', section='',arg='',pageNo=1;
const nav=[['home','home','Главная'],['slides','slides','Презентация'],['rooms','rooms','Объект и план'],['systems','layers','Системы'],['schemes','scheme','Схемы'],['power','battery','Питание'],['budget','wallet','Смета'],['questions','questions','Вопросы'],['terms','book','Словарь'],['saved','bookmark','Избранное']];
const types={slide:'slides',sys:'systems',scheme:'schemes',term:'terms',qa:'questions',room:'rooms',page:'course'};
const qaList=data.questions.map(([q,a],i)=>[q,a,qPages[i],qSlides[i],({25:0,26:1,27:1,28:0,29:1,30:1,31:0,32:1,33:2,34:4,35:4,36:6,37:6})[i+1]??null]).concat(faqExtra);
const base=n=>types[n]||n;
const links=(arr,cls='navlink')=>arr.map(([k,i,t])=>`<a class="${cls} ${base(section)===k?'on':''}" href="#${k}">${ico(i,20)}${t}${cls==='navlink'&&['slides','schemes','questions','terms'].includes(k)?`<em>${{slides:11,schemes:6,questions:qaList.length,terms:data.terms.length}[k]}</em>`:''}</a>`).join('');
const pdfLinks=()=>[['course','Курсовая работа','file'],['slides','Презентация','slides'],['speech','Речь и ответы','mic']].map(([f,t,i])=>`<a class="navlink" href="${f}.pdf" target="_blank" rel="noopener">${ico(i,18)}${t}<em>PDF</em></a>`).join('');
const bookmark=(key=path)=>`<button class="icoBtn ${saved.includes(key)?'chosen':''}" data-save="${esc(key)}" aria-pressed="${saved.includes(key)}" title="В избранное" aria-label="В избранное">${ico('bookmark',21)}</button>`;
const head=(t,small='',extra='')=>`<div class="headrow"><div><h1>${t}</h1>${small?`<p>${small}</p>`:''}</div>${extra}</div>`;
const crumb=(link,t)=>`<a class="crumb" href="#${link}">${ico('left',16)}${t}</a>`;
const btn=(to,title,ic='',cls='')=>`<a class="btn ${cls}" href="#${to}">${ic?ico(ic,18):''}${title}</a>`;
const pdfbtn=(t,n,f='course')=>`<a class="btn" target="_blank" rel="noopener" href="${f}.pdf#page=${n}">${ico('file',17)}${t}</a>`;
const ref=(p,t,scope="")=>`<button class="ev" data-focus="${targetKey(p,t,scope)}" data-photo="course/${p}" title="${esc(pnames[p-1])}">${ico('file',15)}${t?t+' · ':''}с. ${p}</button>`;
const refs=(ps,scope="")=>`<div class="refs">${ps.map(p=>Array.isArray(p)?ref(p[0],p[1],scope):ref(p,"",scope)).join('')}</div>`;
const fold=(a,b,op=false)=>`<details class="fold"${op?' open':''}><summary><span>${a}</span>${ico('down',18,'chev')}</summary><div class="inside">${b}</div></details>`;
const photo=(type,i,alt)=>`<button data-photo="${type}/${i}" class="photo" aria-label="Увеличить. ${esc(alt)}"><img src="assets/${type}${i}.webp" alt="${esc(alt)}"><span class="zoomIco">${ico('zoom',19)}</span></button>`;
const panelhd=(t,l='',more='')=>`<div class="panelHd"><h2>${t}</h2>${l?`<a class="act" href="#${l}">${more}${chev}</a>`:''}</div>`;
const tile=(path,i,color,title,text)=>`<a class="tile" href="#${path}">${pict(i,color)}<h3>${title}</h3><p>${text}</p>${chev}</a>`;
const note=(title,t,c='')=>`<div class="note ${c}"><strong>${title}</strong>${t}</div>`;
const pageLinks=(i,t)=>`<a class="ev" href="#slide/${i}">${ico('slides',16)}${t||'Слайд '+i}</a>`;
const qaItem=n=>`<a class="item" href="#qa/${n}">${ico('q',19,'qicon')}<span class="t">${qaList[n-1][0]}</span>${chev}</a>`;
const termItem=(t,i)=>`<a class="item terms" href="#term/${i}"><b>${t.name}</b><span class="t">${t.full}</span>${chev}</a>`;
const steps=(arr,k=powerData.findIndex(b=>b[3]===arr))=>arr.map(([h,t,f,r],i)=>`<div class="step"><span class="num">${i+1}</span><div><h3>${h}</h3><p>${t}</p>${f?`<div class="equation">${f.replaceAll('|','<br>')}</div>`:''}${r?(k<0?refs(r):stepSources(r,k,i)):''}</div></div>`).join('');
const pager=(key,titles,i,off=0)=>`<div class="pager"><button class="icoBtn" aria-label="Назад" data-go="${key}/${i-1}" ${i<=off?'disabled':''}>${ico('left')}</button><label class="selwrap"><select aria-label="Выбрать материал" data-nav>${titles.map((n,j)=>`<option value="${key}/${j+off}" ${j+off===i?'selected':''}>${esc(n)}</option>`).join('')}</select>${ico('down',17)}</label><button class="icoBtn" aria-label="Далее" data-go="${key}/${i+1}" ${i>=titles.length+off-1?'disabled':''}>${ico('right')}</button>${bookmark()}</div>`;
const titleGroup=['Проект','Датчики и тревоги','Доступ и двери','Расчёт питания','Автономность и смета','Питание и объект'];
function shell(){
 document.documentElement.classList.toggle('dark',dark);
 $('#rail').innerHTML=`<a href="#home" class="brand"><img src="assets/logo.svg" alt=""><b>Защита<span>Курсовая работа</span></b></a>${links(nav.slice(0,2))}<div class="overline">Проект</div>${links(nav.slice(2,7))}<div class="overline">Подготовка</div>${links([studyLinks[0],nav[7],studyLinks[1],...nav.slice(8),studyLinks[2]])}<div class="footrail"><div class="overline">Документы</div>${pdfLinks()}</div>`;
 $('#top').innerHTML=`<div class="headin"><button class="searchbtn" data-search aria-label="Поиск">${ico('search',21)}<span>${innerWidth<600?'Поиск по материалам':'Поиск по слайдам, вопросам и терминам'}</span><kbd>${navigator.platform.includes('Mac')?'⌘':'Ctrl'} K</kbd></button><button class="icoBtn" data-theme title="Сменить тему" aria-label="Сменить тему">${ico(dark?'sun':'moon',21)}</button><a class="icoBtn ${section==='saved'?'chosen':''}" href="#saved" aria-label="Избранное" title="Избранное">${ico('bookmark',21)}</a><div class="user"><span class="ava">АН</span><div><strong>Александр Носов</strong><small>4-МД-7 · Вариант 19</small></div></div></div>`;
 $('#bottom').innerHTML=links([nav[0],['slides','slides','Слайды'],['rooms','rooms','План'],nav[7],['more','menu','Ещё']],'mobnav');
}
function home(){
 return `<section class="hero"><img alt="" src="assets/campus.svg"><div><div class="eyebrow">«Северный чертёж»<i></i>Вариант 19</div><h1>Охранно-пожарная <br>сигнализация и СКУД</h1><div class="actions">${btn('slide/1','По слайдам','play')}${btn('rooms','План этажа','rooms','alt')}</div></div></section>
 ${studyStrip()}
 <section class="section"><div class="sectionHead"><h2>Разбор проекта</h2><a class="act" href="#systems">Все системы ${chev}</a></div>
 <div class="grid3 key3">${tile('power','battery','mint','Резервное питание','25 ч 36 мин автономной работы')}${tile('budget','wallet','or','Смета проекта','1 062 695 ₽ без монтажа')}${tile('schemes','scheme','pur','Схемы подключения','6 схем с пояснениями')}</div></section>
 <div class="columns"><section class="panel">${panelhd('Вопросы к защите','questions','Все '+qaList.length)}${[41,42,46,47,38].map(qaItem).join('')}</section>
 <section class="panel">${panelhd('Словарь','terms','Все термины')}${[2,12,13,14,17].map(i=>termItem(data.terms[i],i)).join('')}</section></div>
 <section class="section panel">${panelhd('Материалы','files','Все файлы')}${pdfLinks()}</section>`;
}
function more(){return head('Все разделы','Александр Носов · 4-МД-7 · Вариант 19')+`<div class="stack"><div class="panel" style="padding:10px">${links([...studyLinks,...nav])}</div><section class="panel">${panelhd('Документы','course','Страницы')}${pdfLinks()}</section></div>`}
function slides(){
 return head('Презентация','11 слайдов с речью, вопросами и ссылками на страницы курсовой.',`<div class="flex">${btn('talk','Речь','mic')}${pdfbtn('Презентация PDF',1,'slides')}<a class="btn" href="slides.pptx" download="Носов_Презентация_19.pptx">${ico('slides',17)}PowerPoint</a></div>`)+`<div class="grid3">${data.slides.map((s,i)=>`<a class="thumb" href="#slide/${i+1}"><img src="assets/slides${i+1}.webp" alt="" loading="lazy"><div class="txt"><small>Слайд ${i+1} · ${s.time}</small><h3>${s.title}</h3></div></a>`).join('')}</div>`
}
function slide(n){
 const s=data.slides[n-1],[text,pages,sc,q,link]=mapSlides[n-1];
 return crumb('slides','Презентация')+head('Слайд '+n+'. '+s.title)+`<div class="detail"><div class="stack">
 ${pager('slide',data.slides.map((s,i)=>(i+1)+' / 11 · '+s.title),n,1)}
 <div class="panel">${photo('slides',n,s.title)}</div><div class="between">${btn('talk/'+n,'Речь крупным шрифтом','mic')}${pageLinksFiles()}</div>
 ${n===2?'<section class="panel pad"><h3>Как читать план</h3>'+keyRooms()+'</section>':''}
 <section class="panel pad nearSource"><h3>Где в курсовой</h3><p>${text}</p>${refs(pages,"t"+n)}<div class="flex" style="margin-top:16px">${btn([1,2].includes(n)?'rooms':link,[1,2].includes(n)?'План и помещения':n===10?'Разбор сметы':n>=8?'Расчёт питания':'Как работает система',n<3?'rooms':n===10?'wallet':n>=8?'battery':'layers')}</div></section>
 <article class="panel pad copy"><div class="between"><h2>Что сказать</h2><span class="pill">${ico('clock',15)}&nbsp;${s.time}</span></div>${s.cue?`<p class="hint">${s.cue}</p>`:''}${s.speech.map(p=>`<p>${p}</p>`).join('')}</article>
 <div class="pager">${n>1?btn('slide/'+(n-1),'Предыдущий'):''}${n<11?btn('slide/'+(n+1),'Слайд '+(n+1),'','primary'):btn('questions','К вопросам','questions','primary')}</div>
 </div><div class="stack">

 ${sc.length?`<section class="panel">${panelhd('Схемы')}${sc.map(schemeItem).join('')}</section>`:''}
 <section class="panel">${panelhd('Вопросы к слайду')}${[...new Set([...q,...qaList.flatMap((x,j)=>x[3]===n?[j+1]:[])])].map(qaItem).join('')}</section></div></div>`
}
const objectText='Я выбрал условный офис ООО «Северный чертёж» по плану 4-МД-7. В Ц2 и Ю1 инженеры проектируют системы зданий. В Ю5 они встречаются с заказчиками. Рядом с основной лестницей находятся пост охраны П4 и щитовая Ц4.';
const fireText='Система проводная, безадресная. Два блока «Сигнал-20П» определяют зону по радиальному пороговому шлейфу. Сигнал дыма перепроверяется по алгоритму B. Ручная кнопка срабатывает сразу.';
const roomText='В 21 малой комнате по одному датчику движения и два дымовых. В Ц2, Ю1 и Ю5 их вдвое больше. Во всех 24 комнатах есть звуковые оповещатели. Санузлы исключены, проходы учтены отдельно.';
qaList.push(['Какой объект вы взяли за основу?',objectText,[1,5,6,7,14,20],2,null],['Какой вид пожарной сигнализации выбран и почему?',fireText+' Задание предусматривает радиальные линии. Возможность безадресной схемы обоснована в разделе 3.1 при допущениях о назначении и площади всего здания.',[2,14,16,18],5,null],['Что вы поставили в комнатах и почему?',roomText,[7,11,12,15,16,17,19],2,null]);
const roomName=r=>r.title.includes(r.id)?r.title:r.id+' · '+r.title;
function roomCard(i){
 const r=rooms[i];
 return `<button data-to="mapArea" class="act onlyM" style="margin-bottom:10px">К плану этажа</button><div class="between"><h2>${roomName(r)}</h2>${bookmark('room/'+r.id)}</div>${letters[r.group]?`<div class="plainKey">${r.group} · ${letters[r.group]} &nbsp; / &nbsp; ${r.id.slice(1)} · номер комнаты</div>`:''}${r.area?`<span class="pill" style="margin:8px 0 0">${num(r.area,1)} м²</span>`:''}<p style="margin:12px 0 16px">${r.why}</p>
 ${[['shield','Охрана',r.os],['fire','Пожарная сигнализация',r.ps],['sound','Оповещение',r.sound],['key','Доступ',r.access]].filter(x=>x[2]).map(([ic,h,t])=>`<div class="roomrow">${ico(ic)}<div><strong>${h}</strong><p>${t}</p></div></div>`).join('')}
 <div class="flex">${btn('scheme/0','Охрана')}${btn('scheme/1','Пожарная')}${btn('scheme/2','СКУД')}</div>${refs([...new Set([6,...r.refs])],'r'+r.id)}`
}
function plan(id){
 const i=rooms.findIndex(r=>r.id===id);
 let k=i<0?rooms.findIndex(r=>r.id==='П4'):i;
 return head('Объект и план этажа','Группа 4-МД-7 · 26 помещений, два крыла и две лестницы',`<button class="btn" data-photo="fig/6">${ico('zoom',18)}План крупно</button>`)+`<div class="stack">
 ${i<0?`<div class="grid2"><article class="panel pad"><h3>Какой объект мы взяли?</h3><p>${objectText}</p>${refs([5,6,7,14,20],'bureau')}</article><article class="panel pad"><h3>Какая здесь пожарная сигнализация?</h3><p>${fireText}</p>${refs([14,16,18,46])}</article></div>`:crumb('rooms','Об объекте и типе пожарной сигнализации')}
 <div class="detail"><div class="stack"><div class="panel"><div class="panelHd"><h2>Размещение приборов</h2>${pageLinks(2)}</div>
 <div id="mapArea" class="plan"><img src="assets/fig6.webp" width="759" height="382" style="height:auto" alt="Исходный план 4-МД-7 с обозначениями комнат">${rooms.map((r,j)=>{let [x,y,a,b]=r.rect;return `<button class="hot ${j===k?'active':''}" aria-label="${roomName(r)}" title="${roomName(r)}" data-room="${j}" style="left:${100*x/759}%;top:${100*y/382}%;width:${100*(a-x)/759}%;height:${100*(b-y)/382}%"></button>`}).join('')}</div>
 <div class="pad" style="padding-top:13px"><p class="small">Л — левое крыло, П — правое, Ц — центр, Ю — нижний ряд. Цифра указывает номер комнаты. Д обозначает дверь.</p>
 <div class="stack sm" style="margin-top:14px">${['Л','П','Ц','Ю','Проходы'].map((g,gi)=>`<div class="quickroom">${rooms.map((r,j)=>r.group===g?`<button class="chip ${j===k?'sel':''}" data-room="${j}">${r.group==='Проходы'&&r.id==='Д1'?'Д1 · Основная':r.id==='Д3'?'Д3 · Запасная':r.id}</button>`:'').join('')}</div>`).join('')}</div></div></div>
 ${fold('Как распределены извещатели?',`<p>${roomText}</p><p>Для охраны получается 21 + 3 × 2 + 12 = 39 датчиков движения. Для обнаружения дыма 21 × 2 + 3 × 4 + 24 + 4 = 82 прибора. Добавляются пять ручных извещателей. Звуковых приборов 24 + 8 = 32.</p>${refs([12,15,17,19])}`)}
 ${fold('Почему в Ц2 нужны две пары?','<p>Для ровного потолка высотой 3 м в работе принят радиус контроля 6,4 м. Если в Ц2 оставить одну пару по центру, до дальнего угла получится 7,71 м. У двух пар, расставленных по половинам, получится максимум 4,84 м. Аналогично проверены Ю1 и Ю5.</p>'+refs([14,15]))}
 ${fold('Почему 851,3 м² и 819,5 м²?',`<p>Левое крыло 169,7 м², правое 167,8 м², центр 143,4 м², нижний ряд 370,4 м². В сумме 851,3 м² без проходов и лестниц. Л4 и П1 считаются санузлами по 15,9 м². Получается 851,3 − 31,8 = 819,5 м². Если в них есть кладовые, проект нужно пересмотреть.</p>${refs([6,7])}`)}
 </div><section id="roomcard" class="panel pad">${roomCard(k)}</section></div></div>`
}
function systems(){
 return head('Системы объекта','Как связаны датчики, блоки, двери и пост охраны.')+`<div class="grid2">${sys.map(([h,a,ic,t],i)=>tile('sys/'+i,ic,['','or','pur','mint','','mint'][i],h,t)).join('')}</div><div class="section">${note('На примере щитовой',`К2 проверяет карту на Д4. О2.18 сообщает об открытии, О2.08 о движении, ПС2.08 о дыме. Это независимые события. <a class="act" href="#room/Ц4">Посмотреть Ц4</a>`)}</div>`
}
function system(i){
 const [h,a,ic,t,st,p,sc,s,pw]=sys[i];
 return crumb('systems','Системы')+head(h,a+' · '+t,bookmark())+`<div class="detail"><div class="panel pad">${steps(st)}${refs(p,'t'+s)}</div><div class="stack"><div class="panel">${panelhd('На схемах')}${sc.map(schemeItem).join('')}</div><div class="panel pad"><div class="actions">${btn('slide/'+s,'Слайд '+s,'slides')}${btn('power/'+pw,'Питание','battery')}${btn('rooms','Объект','rooms')}</div></div>${i===1?note('Короткий ответ',fireText):''}</div></div>`
}
function schemeItem(i){
 const s=data.schemes[i];return `<a class="item" href="#scheme/${i}"><span class="num">${s.letter}</span><span class="t">${s.title}<small>Приложение ${s.letter} · с. ${s.page}</small></span>${chev}</a>`
}
function schemes(){return head('Шесть схем проекта','Три плана размещения и три схемы питания. На каждой странице есть разбор обозначений и пример ответа.')+`<div class="grid2">${data.schemes.map((s,i)=>`<a class="thumb" href="#scheme/${i}"><img src="assets/fig${s.page}.webp" loading="lazy" alt=""><div class="txt"><small>Приложение ${s.letter} · с. ${s.page}</small><h3>${s.title}</h3></div></a>`).join('')}</div>`}
function scheme(i){
 const s=data.schemes[i];return crumb('schemes','Схемы')+head(s.title,'Приложение '+s.letter+' · с. '+s.page)+`<div class="split"><div class="stack pin">${pager('scheme',data.schemes.map(s=>s.letter+' · '+s.title),i)}<div class="panel">${photo('fig',s.page,s.title)}<div class="pad"><p>${s.overview}</p><div class="refs">${ref(s.page,'Лист целиком')}${s.slides.map(n=>pageLinks(n)).join('')}</div></div></div><div class="flex">${btn(i<3?'rooms':'power/'+[1,2,4][i-3],i<3?'Проверить комнату':'К расчёту',i<3?'rooms':'battery')}</div></div>
 <div class="stack">${note('Как рассказать на защите',s.example,'green')}<section class="panel pad"><h2 style="margin-bottom:20px">Как читать схему</h2>${steps(s.steps.map(o=>[o.title,o.text]))}${refs(s.pages)}</section>${fold('Обозначения на схеме',s.legend.map(([k,v])=>`<div class="tech"><b>${k}</b><p>${v}</p></div>`).join(''),true)}${note('Важная деталь',s.caveat)}</div></div>`
}

