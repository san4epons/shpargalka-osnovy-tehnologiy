
'use strict';
const signs=[
 ['Движение','Открытие','Группа шлейфов','О1 / О2','ШС 01–15','ШС 16–20','Щитовая','Пост П4'],
 ['Дым','Кнопка «Р»','Звук «З»','Выход','ПС1','ПС2','Вход 08','Выходы 1–5'],
 ['Комплект «К»','К1 / К2','Д1','Д2','Д3','Д4','Контакт','Замок','Считыватель','Кнопки'],
 ['РИП № 7','Батареи','FU1 / FU2','FU3 / FU4','15 мА','0,65 А'],
 ['РИП № 8 / 9','Свет и звук','РИП № 11','RS-485','ИБП','Батареи','Коэффициенты'],
 ['РИП № 10','Батареи','Стабилизация','Контроллеры','Контакты 1','Контакты 2','Токи','Сброс']
];
const docLinks=[
 ['«Фотон-9» · РИЭЛТА','https://rielta.ru/catalog/izveshchateli/optiko-elektronnye/foton-9/'],
 ['ИО 102-26 · паспорт','https://m-kontakt.ru/produkt/datch_dlya_magn_konstr/docs/io_102_26_passport.pdf'],
 ['«Сигнал-20П» · Болид','https://bolid.ru/production/signal-20p.html']
];
const scopeHints=[
 ['rЦ2','rЦ4','rЦ2','','','','rЦ4','rП4'],
 ['rЦ2','','','','','','rЦ4',''],
 ['','', 'codeД1','codeД2','codeД3','codeД4','',''],
 ['p1','s1.5','p1','p1','s1.1','s1.3'],
 ['p2','','p5','','p6','s6.0','s6.1'],
 ['p4','s4.3','s4.1','','','','s4.0','']
];
function signIcon(i,j){
 const glyph=([['▲','▭','━'],['⊙','Р','З','Вых'],['К']][i]||[])[j];
 if(glyph)return `<span class="deviceSign sg${i}${j}" aria-hidden="true">${glyph}</span>`;
 return `<span class="deviceSign" aria-hidden="true">${ico(['shield','fire','key','battery','battery','battery'][i],19)}</span>`;
}
function schemeFocus(page,key){
 const [type,id]=key.split('.');
 if(type!=='dev'&&type!=='node')return null;
 const i=page-45, j=+id, card=deviceNotes[i]?.[j];
 const b=type==='node'?figNodes[page]?.[j]:figSpots[page]?.[card?.[4]??j];
 if(!b)return null;
 return [...b.slice(0,4),type==='dev'?card[0]:b[4],b[5],''];
}
function cardRefs(i,j){
 const notes=deviceNotes[i][j],sc=scopeHints[i][j];
 if(i===2&&j>=2&&j<=5)scopeTerm(dict[exactIndex('Д'+(j-1))]);
 return `<div class="refs"><button class="ev showMe" data-photo="fig/${45+i}" data-focus="dev.${j}">${ico('zoom',15)}На схеме</button>${notes[3].map((p,t)=>ref(p,t?'':'Курсовая',sc)).join('')}</div>`;
}
function deviceCard(i,j,alone=false){
 const [title,desc,why]=deviceNotes[i][j],s=data.schemes[i];
 return `<article class="deviceCard" id="device${j}"><div>${signIcon(i,j)}</div><div><h3>${title}</h3><p>${desc}</p><p class="because"><b>${i<3?'Почему здесь':'Зачем так'}</b> ${why}</p>${cardRefs(i,j)}${alone?`<div class="refs">${btn('scheme/'+i,'Все обозначения схемы '+s.letter,'scheme')}</div>`:''}</div></article>`;
}
function schemePage(i,start=-1){
 const s=data.schemes[i],rows=deviceNotes[i],p=s.page;
 const overview=['Синий треугольник показывает движение, оранжевый прямоугольник — открытие двери. Линия объединяет трассы нескольких шлейфов.','Красным отмечено обнаружение пожара, синим — звук, зелёным — указатели выхода.','Д1–Д4 обозначают двери. Знак «К» у каждой двери объединяет весь комплект прохода.','Слева основной и резервный источники. В центре четыре отдельные линии, справа два блока и датчики.','Читайте слева направо. У каждого пожарного блока, пульта и компьютера свой источник.','Две ветви питают по две двери. При пожаре снимается ток с замков, контроллеры продолжают работать.'][i];
 const top= i<3?['Датчики и обозначения','Обнаружение и оповещение','Оборудование у дверей'][i]:'Как распределено питание';
 return crumb('schemes','Шесть схем')+head(s.title,'Приложение '+s.letter+' · с. '+p)+`<div class="split diagram">
 <div class="stack pin">${pager('scheme',data.schemes.map(a=>a.letter+' · '+a.title),i)}
 <div class="panel">${photo('fig',p,s.title)}<div class="pad mapIntro"><p>${overview}</p>
 <div class="refs">${ref(p,'Лист целиком')}${s.slides.map(n=>pageLinks(n)).join('')}${btn(i<3?'rooms':'power/'+[1,2,4][i-3],i<3?'Комнаты':'Расчёт',i<3?'rooms':'battery')}</div></div></div>
 <div class="deviceNav" aria-label="Найти обозначение">${signs[i].map((name,j)=>`<button data-to="device${j}" class="chip">${name}</button>`).join('')}</div></div>
 <div class="stack">
 <section class="panel pad devices"><h2>${top}</h2><p class="small">Нажмите «На схеме», чтобы увидеть пример крупно.</p>
 ${rows.map((d,j)=>deviceCard(i,j)).join('')}</section>
 ${note('Как сказать на защите',s.example,'green')}
 ${fold(i<3?'Пульт, компьютер и связь':'Другие узлы на рисунке',`<p class="small">Нажмите название для подсветки на рисунке.</p><div class="refs">${figNodes[p].map((r,j)=>`<button class="ev" data-photo="fig/${p}" data-focus="node.${j}">${ico('zoom',14)}${r[4]}</button>`).join('')}</div>${i<3?refs([8,9]):''}`)}
 ${fold('Как работает система по шагам',steps(s.steps.map(o=>[o.title,o.text]))+refs(s.pages))}
 ${fold('Все обозначения и количество',s.legend.map(([k,v],j)=>`<div class="tech"><button class="act" data-photo="fig/${p}" data-focus="dev.${j}">${k}</button><p>${v}</p></div>`).join(''))}
 ${i===0?fold('Документация производителей',`<div class="refs">${docLinks.map(([t,l])=>`<a class="ev" target="_blank" rel="noopener" href="${l}">${t}${ico('right',14)}</a>`).join('')}</div>`):''}
 ${note('Важная деталь',s.caveat)}
 <div class="pager">${i?btn('scheme/'+(i-1),'Назад','left'):btn('schemes','Шесть схем','scheme')}${i<5?btn('scheme/'+(i+1),'Схема '+data.schemes[i+1].letter,'right','primary'):btn('power/0','К расчётам','battery','primary')}</div>
 </div></div>`;
}
function locateDevice(){
 if(section!=='scheme')return;
 const [route,i,j]=path.split('/');
 if(!/^\d+$/.test(j||'')||!deviceNotes[+i]?.[+j])return;
 requestAnimationFrame(()=>$('#device'+Number(j))?.scrollIntoView({block:'start'}));
}
function registerDevices(){
 deviceNotes.forEach((list,i)=>list.forEach(([name,desc,why],j)=>add(name,desc+' '+why,'схема '+data.schemes[i].letter+' '+signs[i][j]+' '+(data.schemes[i].legend[j]?.[0]||'')+' почему здесь где стоит зачем','scheme/'+i+'/'+j,'Схема '+data.schemes[i].letter,'scheme')));
}
function deviceMatches(s){
 const t=normCode(s);
 return [[/фотон|датчикдвижения|foton9/,['scheme/0/0']],[/ио102|io102|магнитоконтакт|датчикоткры|геркон/,['scheme/0/1','scheme/2/6']],[/групп.*шлейф|синяялини|группашс/,['scheme/0/2']],[/ип212|дымовой|датчикдыма/,['scheme/1/0']],[/ипр|ручнойизвещатель/,['scheme/1/1']],[/иволг|звуковойоповещ/,['scheme/1/2']],[/молния|табловыход/,['scheme/1/3']],[/прокси|proxy5|считыватель/,['scheme/2/8']],[/^ml180|электромагнитныйзамок/,['scheme/2/7']],[/ddr30|стабилизатор/,['scheme/5/2']]].find(a=>a[0].test(t))?.[1]||[];
}
addDefinition('Группа шлейфов','Общая трасса нескольких линий','Провода проложены рядом, но каждый шлейф приходит на свой вход. Например, О1.08 следит за движением в Ц2, а О1.17 — за дверью.','scheme','scheme/0/2',[11,13,45],'Схемы','группа шлейфов трасса синяя линия шс');
defByName.set(normCode('Группа шлейфов'),dict.length-1);
for(const [n,path] of [[26,'0/0'],[27,'0/1'],[28,'1/0'],[29,'1/1'],[30,'1/2'],[31,'1/3'],[32,'2/8'],[33,'2/7'],[85,'5/2']])dict[n].dest='scheme/'+path;

