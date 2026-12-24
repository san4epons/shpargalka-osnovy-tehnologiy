
'use strict';
const values=(key,n,t,min,max,step,un,z)=>`<label class="range">${`<span class="between"><span>${t}</span><output id="${key}o">${num(n,z)} ${un}</output></span>`}<input aria-label="${t}" type="range" min="${min}" max="${max}" step="${step}" value="${n}" id="${key}" data-un="${un}" data-z="${z}"></label>`;
function calcBox(){
 return `<section class="panel pad"><div class="between"><h2>Проверить нагрузку</h2><button class="act" data-reset>Сбросить</button></div><p class="hint">Измените вводные и сравните с циклом 24 + 1 ч. Исходные цифры в разборе не изменятся.</p>
 ${values('pc',90,'ПК с монитором',60,160,1,'Вт',0)}
 ${values('eff',80,'КПД ИБП',65,95,1,'%',0)}
 ${values('left',80,'Остаточная ёмкость всех АКБ',65,100,1,'%',0)}
 ${values('volt',12,'Среднее напряжение АКБ СКУД',10.5,13,0.1,'В',1)}
 <div id="calculated" aria-live="polite"></div></section>`
}
function updateCalc(){
 if(!$('#calculated'))return;
 const [pc,eff,k,v]=['pc','eff','left','volt'].map(key=>{
  const r=$('#'+key);$('#'+key+'o').textContent=num(r.value,+r.dataset.z)+' '+r.dataset.un;return +r.value;
 });
 let res=branchData.map((o,i)=>calcTime(i+1,k/100,pc,v,eff/100));
 let t=Math.min(...res.map(r=>r[0])), j=res.findIndex(r=>r[0]===t);
 let hm=Math.round(60*t),limit=36*100*k*eff/10000;
 $('#calculated').innerHTML=`<div class="note ${t>=25?'green':''}" style="margin-top:11px"><div class="small">Все ветви вместе</div>
 <div class="big">${Math.floor(hm/60)} ч ${hm%60} мин</div>Время ограничивает ветвь «<b>${branchData[j][0]}</b>». ${t<24?'До 24 ч заряда не хватит.':t<25?'Минимум 24 ч достигнут, но полного цикла с часом тревоги нет.':t>30?'Результат выше 30 ч. Запас свыше 30 ч не требует отключать оборудование.':'На 24 ч дежурства и час тревоги заряда хватает.'}</div>
 <table class="ledger"><thead><tr><th>Ветвь</th><th>Нужно, А·ч</th><th>Время, ч</th></tr></thead><tbody>${res.map(([h,c],i)=>`<tr class="${i===j?'selected':''}"><td><a href="#power/${i+1}">${branchData[i][0]}</a></td><td>${num(c,2)}</td><td>${num(h,2)}</td></tr>`).join('')}</tbody></table>
 <p class="small" style="margin-top:13px">Для ПК расчёт при 36 В, для остальных ветвей при номинале 12 В. Ток СКУД от батарей ${num(res[3][2],3)} А. Для ИБП при 36 В получается ${num(res[5][2],3)} А.</p>
 <div class="equation">${num(limit,1)} Вт·ч / ${pc} Вт ≈ ${num(res[5][0],2)} ч</div>
 <p class="small" style="margin-top:9px">Предел мощности ПК на 25 ч при этих условиях ${num(limit/25,2)} Вт. Время оценочное, без пересчёта разрядных характеристик и потерь на проводах.</p>`;
}
function consumption(){
 const names=['Охрана','ПС1','ПС2','СКУД','Пульт','ПК + экран'];
 const amps=branchData.slice(0,5).reduce((s,b)=>s+b[1],0);
 const rows=branchData.map(([name,base,alarm,cap,i])=>{
  const val=x=>i===6?'90 Вт':num(x,3)+' А';
  return `<tr class="${i===6?'selected':''}"><td><a href="#power/${i}">${names[i-1]}</a></td><td>${val(base)}</td><td>${val(alarm)}</td><td><button class="act timeVal" data-photo="course/35" data-focus="p${i}.35" title="Показать строку таблицы 25">${num(calcTime(i)[0],2)} ч</button></td></tr>`;
 }).join('');
 return `<section class="panel pad powerSummary"><div class="between"><h2>Потребление и автономность</h2>${ref(35,'Таблица 25')}</div>
 <p>Расчётное время всего комплекса <b>25 ч 36 мин</b>. Первым разрядится ИБП компьютера. Сверх 24 ч дежурства и часа тревоги остаётся 36 минут.</p>
 <table class="ledger totals" aria-label="Нагрузка и время по расчёту курсовой"><thead><tr><th>Ветвь</th><th>Дежурство</th><th>Тревога</th><th>Время</th></tr></thead><tbody>${rows}</tbody></table>
 <p class="small">Название открывает расчёт, время — строку в курсовой. Доступно 80 % ёмкости. У охраны на час тревоги заложено ещё 0,5 А.</p>
 ${fold('Сколько это в ваттах для всей системы?',`<p><b>Около ${num(12*amps+90/.8,1)} Вт от батарей в дежурном режиме.</b> Это дополнительная оценка по данным работы. В таблице 25 итоговой мощности нет. Потребление из сети 230 В на объекте не измеряли.</p><p>Для пяти независимых источников по 12 В суммарная мощность равна 12 В × ${num(amps,5)} А ≈ ${num(12*amps,1)} Вт. В эту сумму входят собственные токи источников и потери преобразователей СКУД.</p><p>ПК и экран получают 90 Вт. При КПД ИБП 80 % батареи отдают 90 / 0,8 = 112,5 Вт. Складываю мощности в ваттах. Для оценки времени по-прежнему проверяю каждый источник отдельно.</p>${refs([31,32,33,34,35])}`)}
 </section>`;
}
function power(k){
 const [label,title,answer,st,pg,sl,sc,qs]=powerData[k];
 return head('Резервное питание','Охрана на слайде 8. Время работы всех систем на слайде 9.')+`<div class="chips">${powerData.map(([t],i)=>`<a class="chip ${k===i?'sel':''}" href="#power/${i}">${t}</a>`).join('')}</div>
 ${powerGuide(k)}${!k?consumption():""}
 <div class="detail"><div class="stack"><article class="panel pad"><div class="between"><h2>${title}</h2>${bookmark('power/'+k)}</div><p class="flow">${answer}</p><div class="refs">${pageLinks(sl,'Разбор слайда '+sl)}${k===0?btn('power/1','Пример охраны','battery'):btn('scheme/'+sc,'Схема '+data.schemes[sc].letter,'scheme')}<button class="act" data-to="calBox">Калькулятор</button></div></article>
 <section class="panel pad">${steps(st)}</section>
 ${!k?`<section class="panel">${panelhd('Разбор по ветвям')}${branchData.map(([name,_,a,c,i,no])=>`<a class="item" href="#power/${i}"><span class="t">${name}<small>${no?'РИП № '+no:'ИБП 36 В'} · ${c} А·ч</small></span><b class="amount">${num(calcTime(i)[0],2)} ч</b>${chev}</a>`).join('')}</section>`:''}
 <section class="panel pad"><h3>Источники расчёта</h3>${refs(pg.map(p=>[p,pnames[p-1]]),'p'+k)}<div class="refs">${[[7,8,23,29],[10,22,23,27],[10,18,20,24,25,28],[10,18,20,24,25,28],[16,17,22,30,31],[12,13,21],[23,29]][k].map(i=>`<a class="ev" href="${data.budget_sources[i]}" target="_blank" rel="noopener">${sourceNames[i]} [${i}]</a>`).join('')}</div></section></div>
 <div class="stack" id="calBox">${calcBox()}<section class="panel">${panelhd('Что могут спросить')}${qs.map(qaItem).join('')}</section></div></div>`
}
const sourceNames={7:'СП 3',8:'СП 6, прил. Б',10:'РЭ «Сигнал-20П»',12:'С2000М',13:'С2000-ПИ',16:'С2000-2',17:'Proxy-5MSG',18:'ИПР',20:'РИП исп. 50',21:'РИП исп. 54',22:'РИП исп. 56',23:'Аккумуляторы',24:'Табло',25:'Иволга-Г',27:'Фотон-9',28:'ИП 212-141',29:'Штиль SR1101L',30:'ML-180K',31:'DDR-30G-12'};
const total=data.budget.reduce((a,b)=>a+b.total,0);
function budget(k=-1){
 const list=data.budget;
 return head('Смета проекта','Оценка на 24 декабря 2026 года по разделу 6 курсовой.',pageLinks(10))+`<div class="detail"><div class="stack"><section class="panel pad">
 <div class="overline">Стоимость комплектующих</div><div class="big" style="margin:5px 0 12px">${rub(total)}</div><p>Для каждой строки я умножил количество из спецификации на цену за единицу. Затем сложил суммы по шести разделам. Доставка, монтаж, испытания и пусконаладка сюда не входят.</p>
 <div style="margin:16px 0 4px">${list.map((b,i)=>`<button data-budget="${i}" class="rowCost"><span class="between"><span>${b.title}</span><b class="amount">${rub(b.total)}</b></span><span class="bar"><i style="width:${100*b.total/total}%;background:${['#6691f3','#9c6edb','#358fae','#3760ef','#1baa8c','#eda740'][i]}"></i></span><span class="small">${num(b.total/total*100,1)} % · таблица ${b.table}</span></button>`).join('')}</div>${refs([[40,'Табл. 33 · итог']])}</section></div>
 <div class="stack"><article class="panel pad"><h2>Откуда взяты цены</h2><p><b>${rub(566345)}</b> по каталогам производителей. В курсовой эти 21 позиция отмечены буквой К.</p><p><b>${rub(496350)}</b> по учебным расценкам. Это ещё 20 позиций с буквой Р. Если они подорожают на 10 %, итог вырастет на ${rub(49635)}.</p>${refs([37,40,43,44],'prices')}</article>
 ${note('Почему резерв самый дорогой','Три АБ 12100С для ИБП стоят 3 × 66 904 = 200 712 ₽. Это почти половина всей статьи резервного питания в 408 854 ₽. До закупки стоит измерить мощность компьютера и монитора.','green')}
 ${fold('Как определили длины кабеля?',`<p>Для охраны 36 шлейфов × 35 м × 1,1 = 1 386 м, взяли 1 400 м. Для пожарной части 35 × 46 × 1,1 = 1 771 м, взяли 1 800 м. Коэффициент 1,1 даёт около 10 % запаса. Длины нужно уточнить по обмерам.</p>${refs([39,40],'cable')}`)}</div></div>
 <section class="section"><div class="sectionHead"><h2>Все 41 позиция</h2></div><div class="stack sm">${list.map((b,i)=>`<div id="cost${i}">${fold(`${b.title}<small style="display:block;margin-top:3px">${rub(b.total)} · ${b.items.length} поз.</small>`,`<p>${b.why}</p>${refs([[b.page,'Табл. '+b.table]])}<div style="height:16px"></div>${b.items.map(v=>{const key=(v.source.match(/\[(\d+)\]/)||[])[1];return `<div class="budgetLine"><div class="between"><b>${v.name}</b><b class="amount">${rub(v.amount)}</b></div><p>${num(v.qty)} ${v.unit} × ${rub(v.price)}</p><p>${v.reason}</p>${key?`<a href="${data.budget_sources[key]}" target="_blank" rel="noopener" class="out small">${v.source}</a>`:`<span class="pill or">${v.source}</span>`}</div>`}).join('')}`,i===k)}</div>`).join('')}</div></section>`
}
const collect=(v)=>typeof v==='string'?v:Array.isArray(v)?v.map(collect).join(' '):typeof v==='object'&&v?Object.values(v).map(collect).join(' '):String(v??'');
const index=[];
function add(title,sub,aliases,path,type,icon){index.push({title,sub,aliases,path,type,icon})}
data.slides.forEach((s,i)=>add('Слайд '+(i+1)+'. '+s.title,mapSlides[i][0],s.content+' '+s.speech.join(' '),'slide/'+(i+1),'Слайд','slides'));
qaList.forEach(([q,a],i)=>add(q,a,(['','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','ток акб нагрузка на батарею','автономные источники питания','как рассчитали ток ибп','минимум запаса','единицы','объект какая организация административное здание какой объект мы брали взяли взят','вид пожарки тип пс пожарная безадресная радиальная','что где установили расположили комнатах'][i]||extraOral[i-48]?.[4]||'')+' вопрос '+(i+1),'qa/'+(i+1),'Вопрос '+(i+1),'questions'));
add('Объект и план этажа',objectText,'какие помещения где разместили план что расположили','rooms','Объект','rooms');
rooms.forEach(r=>add(roomName(r),r.why+' '+r.os+' '+r.ps+' '+r.sound+' '+r.access,r.id+' '+(r.area||'')+' '+(r.id==='Ц4'?'щитовая Д4 О2.18 О2.08 ПС2.08':r.id==='П4'?'пост дежурный д2':''),'room/'+r.id,'Помещение','rooms'));
sys.forEach(([h,s,ic,t,st],i)=>add(h,t+' '+collect(st),s+' '+(i===1?'пожарка вид пожарной сигнализации тип пожарки адресная безадресная':''),'sys/'+i,'Система',ic));
data.schemes.forEach((s,i)=>add('Схема '+s.letter+'. '+s.title,s.overview+' '+collect(s.steps)+' '+collect(s.legend)+' '+s.example+' '+s.caveat,'приложение '+s.letter+' схема '+(i+1)+' подключение','scheme/'+i,'Схема','scheme'));
data.terms.forEach((t,i)=>add(t.name,t.full+'. '+t.desc,t.aliases+' '+t.full,'term/'+i,'Словарь','book'));
powerData.forEach(([t,h,ans,steps],i)=>add(h,ans+' '+collect(steps),t+' '+['источники автономного питания аккумулятор как рассчитывали нагрузку на батарею время автономности срок работы','ток охраны 1,455 пример расчет емкости акб 1,955 28,25 46,09 52','ПС1 слева','ПС2 справа','питание СКУД КПД замки','пост пульт','резерв ПК монитор ИБП Штиль 90 Вт 25,6 25,60'][i],'power/'+i,'Расчёт','battery'));
add('Смета проекта','Общая стоимость 1 062 695 ₽. Каталожные цены и учебные расценки, без монтажа.','сумма бюджет затраты итог цена сколько стоит миллион 1062695 стоимость проекта как считали смету расчёт стоимости рассчитывали откуда берутся цены сумма стоимость проекта','budget','Смета','wallet');
data.budget.forEach((b,i)=>add(b.title,b.why+' '+collect(b.items),b.total+' стоимость цена купить','budget/'+i,'Смета','wallet'));
data.pages.forEach((t,i)=>add('С. '+(i+1)+'. '+pnames[i],t.replace(/^\d+ /,''),'курсовая страница '+(i+1),'page/'+(i+1),'Курсовая','file'));
add('Сколько потребляет весь комплекс и на сколько хватает батарей?', '25 часов 36 минут. Нагрузка по шести ветвям приведена в таблице 25 на с. 35. Оценка суммарной мощности от аккумуляторов в дежурстве около 173,6 Вт.', 'потребление автономность сколько автономного питания работает батарея мощность в ваттах общий ток', 'power','Питание','battery');
add('Какие страницы изменились?', 'С. 1, 5, 6, 7 и 41. Офис ООО «Северный чертёж». Пять страниц для печати в одном PDF.', 'измененные переделанные распечатать печать замена листов', 'course','Курсовая','file');
add('Скачать материалы к защите','Курсовая, слайды, речь, ответы, пять листов для печати и памятка для телефона.','скачать документы файлы pdf пдф ворд word docx pptx презентация power point распечатать для телефона','files','Файлы','download');
add('Речь на 2–3 минуты','От плана офиса к шести схемам и расчёту питания. Синие слова открывают подсказки.','таймер секундомер выступление репетиция короткая речь быстро рассказ 2 3 минуты по схемам','talk','Речь','mic');
add('Речь по слайдам','Текст выступления, секундомер и регулируемый размер шрифта.','таймер секундомер выступление репетиция текст слайдов говорить','talk/1','Речь','mic');
add('Тренировка ответов','Проверьте себя по всем вопросам. Отмеченные вопросы можно пройти ещё раз.','проверка себя тест экзамен тренажер выучить карточки','practice','Вопросы','training');
registerDevices();
makeSearchIndex(index);
function findHits(q,limit=55){
 const str=q.toLowerCase().replace(/ё/g,'е').trim();
 const fast=/^(?:речь|текст)(?: к| по| для)?(?: слайд[ауе]?)?\s*(\d{1,2})$/.exec(str);
 if(fast&&+fast[1]>=1&&+fast[1]<=11){const num=+fast[1];return [{title:'Речь · '+data.slides[num-1].title,sub:data.slides[num-1].speech.join(' '),type:'Слайд '+num,icon:'mic',path:'talk/'+num},index.find(r=>r.path==='slide/'+num)]}
 const preferred=[
  [/^(?:skud|скуд|crel)$/,['term/2','sys/3','scheme/2']],
  [/^(?:akb|акб)$/,['term/14','qa/42','power']],
  [/^(?:ibp|ибп|ups)$/,['term/13','power/6','qa/43']],
  [/^(?:rip|рип)$/,['term/12','qa/42','power']],
  [/^(?:питние|питане|питанее|питоние|питания|петание|питани|питанье|расчет питания|питанеи|gbyfybt|gbnfybt)$/,['power','qa/41','page/35']],
  [/время.*ибп|уменьшится заряд|100 ?вт/,['qa/37','power/6','page/34']],
  [/^пожарко$|^пожрка$|^пажарка$|^пажарная/,['qa/47','sys/1','scheme/1']],
  [/скачат|файлы|pptx|docx|^пдф|^pdf|ворд|для телефона/,['files','course']],
  [/^речь|репетиц|таймер|секундомер|кратк.*реч|коротк.*реч/,['talk','talk/1','files']],
  [/^тренир|проверить себя|тренажер/,['practice']],
  [/общая стоимость|сколько стои|цена проекта|во сколько обош/,['budget','slide/10','qa/38']],
  [/^щитова|^д4$|^ц4$|^о2[.,]18$|^пс2[.,]0?8$/,['room/Ц4','qa/18','slide/4']],
  [/^ю5$|переговорн/,['room/Ю5','qa/48','rooms']],
  [/^ц2$|^ю1$|проектн.*групп/,[str==='ю1'?'room/Ю1':'room/Ц2','room/Ю1','qa/13']],
  [/^п4$|пост охраны|^д2$/,['room/П4','slide/3']],
  [/^пс1$|^пс2$/,['power/'+(str==='пс1'?2:3),'qa/33','scheme/1']],
  [/^1[.,]455|^1[.,]955|^46[.,]09|^28[.,]25/,['power/1','qa/41','slide/8']],
  [/сколько.*(?:ватт|ампер).*?(?:пк|ибп|компьют)|^90 ?вт$|^3[.,]125/,['qa/43','power/6','slide/9']],
  [/сколько.*(?:аккумулятор|батаре)|сколько.*(?:рип|ибп)|источник.*(?:автоном|питания)/,['qa/42','power','page/27']],
  [/^алгоритм|перезапрос/,['qa/14','sys/1','page/14']],
  [/^автономка$|^сколько держит|сколько.*проработ|на сколько хватит/,['power','page/35','qa/44']],
  [/изменил|передел|распечата|замен.*лист|для печати/,['course']],
  [/сколько.*(?:автоном|потребл|ватт|хват|работа)|время.*работ|общ.*(?:потребл|мощност|ток)|^потреблен|автономное питание|сколько.*питания/,['power','page/35','power/0']],
  [/^(?:пожарка|вид пожарки|пожарная сигнализация)$|(?:какой|тип|вид).*пожар/,['qa/47','sys/1','scheme/1']],
  [/объект.*(брал|взя|проект|защи|здани)|какой объект|какую органи|бюро|северный чертеж|какая компани|что за (?:фирма|организация)/,['qa/46','rooms','slide/2']],
  [/(?:как|располож|что|где).*(?:комнат|помещен)|сколько (?:датчик|извещател)/,['qa/48','rooms','qa/12','qa/10']],
  [/^питание$|^резервное питание$|^автономность$|^автаномность$/,['power/0','qa/41','slide/9']],
  [/^(?:бюджет|смета|цена|стоимость)$|(?:счита|считали|откуда|рассчит|цен|стоим).*?(?:смет|проект)/,['budget','slide/10','qa/38']],
  [/^25[.,]60?$/,['power/6','slide/9','qa/36']],
  [/^(?:схема|приложение) ([а-где])$/,['scheme/'+'абвгде'.indexOf(str.at(-1))]],
  [/нагруз.*(?:акб|батар|аккум)/,['qa/41','power/1','power/0']],
  [/автономн.*источник/,['qa/42','power/0','sys/5']]
 ].find(([re])=>re.test(str))?.[1]||[];
 return [...new Set([...oralSearch(str).map(p=>index.find(r=>r.path===p)).filter(Boolean),...directTerms(q).map(n=>index.find(r=>r.path==="term/"+n)).filter(Boolean),...deviceMatches(str).map(p=>index.find(r=>r.path===p)).filter(Boolean),...preferred.map(p=>index.find(r=>r.path===p)).filter(Boolean),...smartSearch(q,limit)])].slice(0,limit)
}
function result(r,k=''){
 if(r.path.startsWith('term/'))return termRow(+r.path.split('/')[1]);
 return `<a class="result ${k}" href="#${r.path}"><span class="pict">${ico(r.icon,19)}</span><span><b>${esc(r.title)}</b><small>${esc(k==='priority'?r.sub.slice(0,560):r.sub.slice(0,200))}</small></span><span class="tag">${r.type}</span></a>`
}
const empty=(h,p)=>`<section class="empty"><h3>${h}</h3><p>${p}</p></section>`;
function savedScreen(){
 const rows=saved.map(p=>index.find(a=>a.path===p)).filter(Boolean);
 return head('Избранное','Сохранённые в этом браузере материалы.')+(rows.length?`<div class="panel" style="padding:8px">${rows.map(r=>`<div class="between">${result(r)}${bookmark(r.path)}</div>`).join('')}</div>`:empty('Пока нет закладок','Нажмите на значок закладки рядом со слайдом, вопросом или термином.'))
}
const filters={terms:0,questions:0};
const questionGroup=n=>n===99?'Резервное питание':n===98?'Охранная сигнализация':n===97?'Запасной выход':n>=91?([91,92,95].includes(n)?"Сетевой контроллер":"Пункт 4 и доступ"):lineQuestions.includes(n)?'Тип сигнализации':titleGroup[Math.floor((n-1)/8)];
function filterPage(kind){
 const t=kind==='terms', f=filters[kind];
 let groups=t?['Все',...new Set(data.terms.map(v=>v.cat))].map((x,i)=>[x,i]):oralChoices;
 return head(t?'Словарь':'Вопросы к защите',t?data.terms.length+' терминов, сокращений и обозначений с примерами из проекта.':qaList.length+' вопросов с ответами. Дополнительные расчёты отмечены отдельно.',t?'':`<div class="flex">${btn('practice','Тренировка','training')}${pdfbtn('48 вопросов в PDF',1,'answers')}</div>`)+`<div class="sbar">${ico('search')}<input type="search" id="local" aria-label="Поиск внутри раздела" placeholder="${t?'Например, ИБП, ШС или RS-485':'Турникет, окна, санузлы, шлейфы…'}"></div><div class="chips scrollChips">${groups.map(([g,i])=>`<button data-filter="${i}" class="chip ${i===f?'sel':''}">${g}</button>`).join('')}</div><div id="quickDefs"></div><div id="collection"></div>`
}
function collection(){
 if(!$('#local'))return;
 const t=section==='terms',f=filters[section],q=$('#local').value.trim(),group=t?[...new Set(data.terms.map(v=>v.cat))][f-1]:'';
 let entries=(q?findHits(!t&&/^\d+$/.test(q)&&!oralSearch(q).length?'вопрос '+q:q,index.length):index).filter(x=>x.path.startsWith(t?'term/':'qa/')).map(x=>+x.path.split('/')[1]);
 entries=entries.filter(i=>!f||(t?data.terms[i].cat===group:oralSelect(i,f)));
 if(!q&&!t&&f===13)entries=[...assignmentQuestions];
 if(!q&&!t&&f===12)entries=[...lineQuestions];
 if(!q&&!t&&!f)entries=[...new Set([...oralFirst,...entries.slice(48),...entries])];
 
 if(!q&&t)entries.sort((a,b)=>data.terms[a].name.localeCompare(data.terms[b].name,'ru',{numeric:true}));
 const quick=!t&&q?findHits(q,24).filter(r=>r.path.startsWith('term/')).slice(0,4).map(r=>+r.path.split('/')[1]):[];
 $('#quickDefs').innerHTML=f?'':q?(quick.length?defGroup(quick,'Расшифровка'):''):(t?termChips():oralShortcuts());
 $('#collection').innerHTML=entries.length?`<div class="small" style="margin-bottom:10px">Найдено ${entries.length}</div><div class="${t?'entryGrid shortList panel':'stack sm'}">${entries.map(n=>{
  if(t)return termRow(n);
  const [title,a,pg,s,pw]=qaList[n-1];
  return fold(`<small style="display:block;margin-bottom:6px">${n}. ${questionGroup(n)} · слайд ${s}${optionalDesign(n)?" · дополнение":""}</small>${title}`,`<p>${a}</p>${oralEvidence(n)}<div class="refs">${pageLinks(s)}${pg.map(p=>ref(p,'',qaScope(n,s,pw))).join('')}${btn('qa/'+n,[49,50,51,52,57,58,59].includes(n)?'Посмотреть подсчёт':'Подробнее')}${bookmark('qa/'+n)}</div>`)
 }).join('')}</div>`:(quick.length?'':empty('Совпадений нет','Выберите «Все» или попробуйте более короткий запрос.'));
 inlineGlossary($('#collection'));
}
function qa(n){
 const [title,a,pp,sl,pw]=qaList[n-1];
 return `<div class="reading">${crumb('questions','Вопросы к защите')}<div class="stack">${pager('qa',qaList.map((o,i)=>'Вопрос '+(i+1)+' · '+questionGroup(i+1)),n,1)}
 <article class="panel pad copy"><h1 style="font-size:clamp(1.38rem,3vw,1.9rem);margin-bottom:18px">${title}</h1>${note(optionalDesign(n)?'Дополнение к защите':'Ответ на защите',a,'green')}${n===83?batteryOverview():""}${oralEvidence(n)}${oralHelp(n)}<div class="sectionHead" style="margin-top:22px"><h3>${optionalDesign(n)?"Исходные данные в курсовой":"В курсовой"}</h3></div>${refs(pp.map(p=>[p,pnames[p-1]]),qaScope(n,sl,pw))}
 <div class="refs">${pageLinks(sl)}${pw!==null?btn('power/'+pw,'Как посчитано','battery'):n===18?btn('room/Ц4','Щитовая','rooms'):n===46||n===48||sl===2?btn('rooms','План этажа','rooms'):n===47?btn('sys/1','Вид пожарной системы','fire'):n===38||n===39?btn('budget','Смета','wallet'):''}${mapSlides[sl-1][2].map(j=>btn('scheme/'+j,'Схема '+data.schemes[j].letter)).join('')}</div></article>
 ${n===41?`<div class="panel pad">${steps(powerData[1][3])}</div>`:''}</div></div>`
}
function term(i){
 const t=data.terms[i];
 const related=smartSearch(t.name,60).filter(r=>/^(power|slide|scheme|sys|qa|room)\//.test(r.path)).slice(0,4);
 return `<div class="reading">${crumb('terms','Словарь')}<article class="panel pad"><div class="between"><span class="pill">${t.cat}</span>${bookmark()}</div><h1 style="margin:10px 0">${t.name}</h1><h2 style="font-size:1.26rem;margin-bottom:16px">${t.full}</h2><p class="copy">${t.desc}</p>${t.dest?btn(t.dest,t.dest.startsWith('room/')?'Показать на плане':'Открыть раздел','right'):''}${refs(t.pages.map(p=>[p,pnames[p-1]]),scopeTerm(t))}</article>${related.length?`<section class="section panel">${panelhd('Где встречается')}${related.map(r=>result(r)).join('')}</section>`:''}</div>`
}
function course(){
 return head('Курсовая работа','Вариант 19 · 50 страниц. Выберите страницу для просмотра.',pdfbtn('Открыть PDF',1))+`<section class="panel pad" style="margin-bottom:20px"><div class="between" style="flex-wrap:wrap;gap:12px"><h2>Пять страниц для замены</h2><div class="flex">${pdfbtn('5 листов PDF',1,'changes')}<a class="btn" href="changes.docx" download="Носов_19_Листы_1_5-7_41.docx">${ico('download',16)}5 листов Word</a></div></div><p>В работе об офисе ООО «Северный чертёж» изменились только эти страницы. Остальные 45 страниц совпадают с предыдущей версией.</p>${refs([[1,'Титульный лист'],[5,'Введение'],[6,'План и доступ'],[7,'Назначение залов'],[41,'Заключение']])}</section><div class="grid2">${[[1,5,'Задание и введение'],[6,9,'Объект и управление'],[10,13,'Охранная сигнализация'],[14,19,'Пожарная сигнализация'],[20,24,'Контроль доступа'],[25,36,'Электропитание'],[37,41,'Смета и выводы'],[42,44,'Библиография'],[45,50,'Приложения']].map(([a,b,t])=>`<div class="panel">${panelhd(t)}${pnames.slice(a-1,b).map((t,j)=>`<button data-photo="course/${a+j}" class="item"><span class="num">${a+j}</span><span>${t}</span>${chev}</button>`).join('')}</div>`).join('')}</div>`
}
function page(n){
 return `<div class="reading">${crumb('course','Курсовая работа')}<div class="stack">${pager('page',pnames.map((p,i)=>'С. '+(i+1)+' · '+p),n,1)}
 <div class="flex">${pdfbtn('Страница в PDF',n)}${n>=45?btn('scheme/'+(n-45),'Разбор схемы','scheme'):''}${mapSlides.map((s,i)=>s[1].some(p=>p[0]===n)?pageLinks(i+1):'').join('')}</div><div class="panel">${photo('course',n,pnames[n-1])}</div>${bottomCount(n)}</div></div>`
}
const v=$('#view'),f=$('#find');
let viewMode='',viewPage=0,zoom=1;
const viewer=showSource;
let tick=0;
function notify(s){clearTimeout(tick);$('#toast').textContent=s;$('#toast').classList.add('show');tick=setTimeout(()=>$('#toast').classList.remove('show'),2100)}
let pick=-1;
function searchItems(){
 const q=$('#query').value.trim();
 let items=q?findHits(q,55):['qa/49','qa/57','qa/73','qa/65','qa/41','qa/71'].map(p=>index.find(r=>r.path===p));
 const recent=get('recent',[]).map(p=>index.find(r=>r.path===p)).filter(x=>x);
 if(!q)items=items.filter(x=>!recent.includes(x));
 $('#results').innerHTML=(!q?`<div class="suggestions">${['Д1','Ц2','Орион','СКУД','Фотон-9','4,7 кОм','Питание','Смета','Речь 8'].map(x=>`<button class="chip" data-suggest="${x}">${x}</button>`).join('')}</div>`:'')+(!q&&recent.length?'<div class="overline">Недавно открывали</div>'+recent.map(x=>result(x)).join(''):'')+`<div class="overline">${!q?'Быстрый доступ':'Результаты поиска'}</div>`+(items.length?items.map((x,j)=>result(x,q&&j===0&&/^(qa|term)\//.test(x.path)?'priority':'')).join(''):empty('Ничего не найдено','Попробуйте «нагрузка на батарею», «слайд 8», «Ц4» или «с. 31».'));
 $('#results').scrollTop=0;pick=-1;
}
function find(){if(v.open)v.close();if(!f.open)f.showModal();$('#query').value='';searchItems();$('#query').focus()}
$('#lens').innerHTML=ico('search',22);$('[data-close]').innerHTML=ico('close');
$('#query').addEventListener('input',searchItems);
$('#query').addEventListener('keydown',e=>{
 const results=$$('#results a');
 if(!results.length)return;
 if(e.key==='Enter'){e.preventDefault();results[Math.max(0,pick)].click()}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();pick=pick<0?(e.key==='ArrowDown'?0:results.length-1):(pick+(e.key==='ArrowDown'?1:-1)+results.length)%results.length;
  results.forEach((el,i)=>el.classList.toggle('pick',i===pick));results[pick].scrollIntoView({block:'nearest'});
 }
});
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();find()}
 if($('#sensor').open||$('#definition').open||$('#aid').open||f.open||e.target.matches('input,select,textarea'))return;
 let n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(v.open&&n&&viewMode!=='fig'&&viewPage+n>=1&&viewPage+n<=(viewMode==='slides'?11:50))viewer(viewMode+'/'+(viewPage+n));
 else if(!v.open&&n&&['qa','slide','scheme','page'].includes(section)){const b=$$('.pager [data-go]')[n===1?1:0];if(b&&!b.disabled)b.click()}
});
function showCost(i){
 const el=$('#cost'+i);if(!el)return;
 el.firstElementChild.open=true;el.scrollIntoView({block:'start'});
}
function closeModals(){if($('#sensor').open)$('#sensor').close();if($("#aid").open)$("#aid").close();if($("#definition").open)$("#definition").close();if(f.open)f.close();if(v.open)v.close()}
function roomSelect(i){
 const r=rooms[i];if(!r)return;
 path='room/'+r.id;history.pushState(null,'','#'+path);section='room';arg=r.id;
 $$('[data-room]').forEach(x=>x.classList.toggle('active',+x.dataset.room===i&&x.classList.contains('hot')));
 $$('.quickroom .chip').forEach(x=>x.classList.toggle('sel',+x.dataset.room===i));
 $('#roomcard').innerHTML=roomCard(i);inlineGlossary($('#roomcard'));
 if(innerWidth<=1050||$('#roomcard').getBoundingClientRect().top<40)$('#roomcard').scrollIntoView({block:'start'});
}
document.addEventListener('click',e=>{
 const o=e.target.closest('button,a,dialog');
 if(!o)return;
 if(o.tagName==='DIALOG'){const r=o.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)o.close();return}
 if(o.classList.contains('skip')){e.preventDefault();$('#main').focus();return}
 const a=o.dataset;
 if(o.closest('#results')&&o.tagName==='A'){f.close();let key=decodeURIComponent(o.hash.slice(1));set('recent',[key,...get('recent',[]).filter(p=>p!==key)].slice(0,3));if(key===path)render()}
 if(a.search!==undefined)find();
 if(a.close!==undefined)closeModals();
 if(a.theme!==undefined){dark=!dark;set('dark',dark);shell()}
 if(a.photo)viewer(a.photo,a.focus||'');
 if(a.to)$('#'+a.to)?.scrollIntoView({block:'start'});
 if(a.zoom){
  if(a.zoom==='close'){v.close();return}
  let el=$('#view .scroll'),w=el.clientWidth,h=el.clientHeight,x=el.scrollLeft,y=el.scrollTop,old=zoom;
  zoom=a.zoom==='fit'?1:Math.max(1,Math.min(5,zoom*(a.zoom==='plus'?1.5:1/1.5)));
  $('#view .canvasSheet').style.width=zoom*100+'%';el.scrollLeft=(x+w/2)*zoom/old-w/2;el.scrollTop=(y+h/2)*zoom/old-h/2;
 }
 if(a.go)location.hash=a.go;
 if(a.save){
  let key=a.save, add=!saved.includes(key);saved=add?[key,...saved]:saved.filter(p=>p!==key);
  set('saved',saved);
  $$('[data-save]').filter(b=>b.dataset.save===key).forEach(b=>{b.classList.toggle('chosen',add);b.setAttribute('aria-pressed',String(add))});
  notify(add?'Добавлено в избранное':'Удалено из избранного');if(section==='saved')render()
 }
 if(a.filter!==undefined){filters[section]=+a.filter;$$('[data-filter]').forEach(b=>b.classList.toggle('sel',+b.dataset.filter===filters[section]));collection()}
 if(a.room!==undefined)roomSelect(+a.room);
 if(a.budget!==undefined)showCost(+a.budget);
 if(a.reset!==undefined){$$('input[type=range]').forEach(x=>x.value=x.defaultValue);updateCalc()}
});
document.addEventListener('input',e=>{if(e.target.id==='local')collection();if(e.target.type==='range')updateCalc()});
document.addEventListener('change',e=>{if(e.target.hasAttribute('data-nav'))location.hash=e.target.value});
function render(){
 closeModals();
 try{path=decodeURIComponent(location.hash.slice(1))||'home'}catch{path='home'}
 [section,arg]=path.split('/');
 if(section==='questions'&&arg&&oralChoices.some(g=>g[1]===+arg))filters.questions=+arg;
 const n=Number(arg),valid=(a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
 if(section!=='talk')stopTime();
 const pages={home,files:filePage,talk:()=>!arg||arg==='short'?compactSpeech():talkPage(valid(1,11)?n:lastTalk()),practice:quizScreen,more,systems,sys:()=>system(valid(0,5)?n:0),rooms:()=>plan(),room:()=>plan(arg),schemes,scheme:()=>scheme(valid(0,5)?n:0),slides,slide:()=>slide(valid(1,11)?n:1),power:()=>power(valid(0,6)?n:0),budget:()=>budget(valid(0,5)?n:-1),questions:()=>filterPage('questions'),qa:()=>qa(valid(1,qaList.length)?n:1),terms:()=>filterPage('terms'),term:()=>term(valid(0,data.terms.length-1)?n:0),saved:savedScreen,page:()=>page(valid(1,50)?n:1),course};
 if(!Object.hasOwn(pages,section))section='home';
 shell();$('#main').innerHTML=pages[section]();
 document.title=($('#main h1')?.textContent||'Защита курсовой')+' · Вариант 19';
 updateCalc();collection();inlineGlossary($("#main"));if(section==='talk')clockControls();window.scrollTo(0,0);locateDevice();
 if(section==='budget'&&valid(0,5))showCost(n);
 if(section==='room'&&innerWidth<=1050)$('#roomcard').scrollIntoView({block:'start'});
 if(['questions','terms'].includes(section))$('.chips .sel')?.scrollIntoView({block:'nearest',inline:'nearest'});
}
history.scrollRestoration='manual';
window.addEventListener('hashchange',render);
window.matchMedia('(max-width:600px)').addEventListener('change',shell);
render()

