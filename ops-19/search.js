/* Local search. Each posting keeps the best field weight for that document. */
;(function (global) {
  'use strict';
  let docs = [], post = new Map(), stems = new Map(), vocabulary = [];
  const keyboard = "qwertyuiop[]asdfghjkl;'zxcvbnm,.", ru = "йцукенгшщзхъфывапролджэячсмитьбю";
  const switchLayout = s => s.replace(/[a-z\[\];',.]/g,c=>ru[keyboard.indexOf(c)] || c);
  const look = {c:'с',o:'о',a:'а',b:'в',e:'е',p:'р',k:'к',m:'м',x:'х',y:'у',t:'т',h:'н'};
  const basic = s=>String(s||'').toLowerCase().replace(/ё/g,'е').replace(/[‐‑‒–—−]/g,'-').replace(/\s+/gu,' ').trim();
  function normalize(s) {
    return basic(s)
      .replace(/(\d),(?=\d)/g,'$1.')
      .replace(/(?:\d{1,3} )(?:\d{3} )*\d{3}(?!\d)/g,v=>v.replace(/ /g,''))
      .replace(/[а-яa-z0-9]+/g,t=>/[а-я]/.test(t) || /^[coрpkam]\d/.test(t) ? t.replace(/[coabepkmxyth]/g,c=>look[c]):t)
      .replace(/([сc])\s*-?\s*2000\s*-?\s*(пи|pi|м|m|2)(?![a-zа-я0-9])/g,(_,a,b)=>'с2000'+(b==='pi'?'пи':b==='m'?'м':b))
      .replace(/сигнал\s*-?\s*20\s*[пp]/g,'сигнал20п')
      .replace(/(?:rs|рс)\s*-?\s*(485|232)/g,'rs$1')
      .replace(/(^|[^а-яa-z0-9])(пс|[длпцкюо])\s*([0-9])(?=\W|$)/g,'$1$2$3')
      .replace(/(^|[^а-яa-z0-9])(вт|а)\s*[·⋅*]\s*ч(?![а-яa-z0-9])/g,'$1$2ч')
      .match(/[a-zа-я0-9]+(?:\.\d+)*/g)?.join(' ') || '';
  }
  const stop = new Set(('как какой какие какая какое какого каких сколько чего зачем почему чем это был было быть за из для со на об от по во при до под или мы вы мне ли про что если где там тут узнать можно нужно такой у меня нас вас работает объясни расскажи откуда там дали идет было будет чем между когда сам сами этот этой его чтобы давай пожалуйста').split(' '));
  const tail = /(?:иями|ями|ыми|ими|его|ого|ему|ому|ией|иям|иян|иях|ами|иях|ов|ев|ам|ом|ям|ем|ой|ей|ые|ие|ий|ый|ое|ая|яя|ях|ах|ую|юю|ия|ию|ии|ых|им|ым|их|ет|ут|ют|а|я|у|е|и|ы|о|ю|ь)$/;
  const stem = t=>t.length>=5 && /^[а-я]+$/.test(t) ? t.replace(tail,'') : t;
  const groups = [
    'дым дыма дымовой дымовые задымление',
    'скуд управление проход пропуск',
    'автономность автономный автономные резервное рип ибп',
    'аккумулятор батарею аккумуляторы акб батарея',
    'пожарка пожарная пожарные пс',
    'расчет считали считать расчетом рассчитана рассчитывают рассчитан посчитан расчеты',
    'акб аб аккумулятор батарея батареи батарей батарейка аккумуляторный аккум',
    'резервный автономный автономность автономка резерв резервирование бесперебойный',
    'источник рип ибп бесперебойник ups',
    'цена стоимость смета бюджет затраты расценка стоит сумма деньги рубли',
    'скуд доступ пропуск допуск проход',
    'охрана охранная ос охранка',
    'пс пожарка пожарная пожар пожарный задымление',
    'извещатель датчик детектор',
    'ипр ручной ручник', 'оповещение оповещатель звук сирена иволга соуэ',
    'нагрузка нагрузки нагрузку потребление потребляемый ток токи тока',
    'расчет рассчитывали рассчитали рассчитать посчитали считали посчитать расчетный рассчитывается формула вычислить',
    'емкость заряд емкости ач', 'автономность время длительность срок продолжительность',
    'питание электропитание питать питается',
    'щитовая щитовой электрощитовая ц4 д4','пост п4 д2','дверь двери дверей дверной',
    'персональный пк компьютер комп pc', 'пульт с2000м', 'с2000пи повторитель', 'контроллер с20002',
    'шлейф шс луч', 'карта карточка mifare', 'алгоритм перезапрос',
    'движение объемный фотон', 'контакт геркон магнитоконтактный открывание',
    'считыватель proxy прокси', 'монитор экран', 'разблокировка отпирание открытие разблокировать',
    'контакт реле', 'мощность ватт вт', 'орион orion', 'с2000м s2000m', 'с20002 s20002', 'с2000пи s2000pi'
  ];
  const related = new Map();
  for (const group of groups) {
    const words = group.split(' ');
    for (const w of words) {
      const key=stem(w); if(!related.has(key)) related.set(key,new Set());
      for (const u of words) related.get(key).add(u);
    }
  }
  function put(map,key,i,weight) {
    let dst=map.get(key);
    if(!dst) map.set(key,dst=new Map());
    if(!dst.has(i)) dst.set(i,weight);
  }
  function makeSearchIndex(arr) {
    post = new Map(); stems = new Map();
    docs=arr.map((item,i)=>{
      const title=normalize(item.title), aliases=normalize(item.aliases), sub=normalize(item.sub);
      const path=basic(item.path), parts=path.split('/');
      const fields=[[title,1],[aliases,.86],[sub,.58],[normalize(item.type),.38]];
      if(parts[0]==='room') {
        fields.unshift([normalize(parts[1]),1.1]);
        if(parts[1]==='ц4')fields.unshift(['д4',1.1]);
        if(parts[1]==='п4')fields.unshift(['д2',1.1]);
      }
      for(const [field,weight] of fields) {
        for(const t of new Set(field.split(' '))) {
          if(!t)continue;
          put(post,t,i,weight);
          const root=stem(t); if(root.length>=3)put(stems,root,i,weight);
        }
      }
      return {item,title,aliases,sub,path,kind:parts[0]};
    });
    vocabulary=[...post.keys()];
  }
  /* Bounded Damerau edit distance; include adjacent transpositions. */
  function near(a,b,d) {
    if(Math.abs(a.length-b.length)>d)return false;
    let prev=Array.from({length:b.length+1},(_,i)=>i), last;
    for(let i=1;i<=a.length;i++) {
      const row=[i]; let low=i;
      for(let j=1;j<=b.length;j++) {
        let v=Math.min(prev[j]+1,row[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
        if(i>1 && j>1 && a[i-1]===b[j-2] && a[i-2]===b[j-1])v=Math.min(v,last[j-2]+1);
        low=Math.min(low,v); row[j]=v;
      }
      if(low>d)return false;
      last=prev;prev=row;
    }
    return prev[b.length]<=d;
  }
  const lead = /^(слайд(?:а|е|у|ы)?|слаид|slide|стр(?:аниц[ауеы]?)?|с|page|вопрос(?:а|у|ы)?|ответ|в|qa)\s*\.?\s*(?:№|#)?\s*0*(\d{1,3})[.?]?$/;
  function direct(s) {
    let m=s.match(lead);if(!m)return '';
    const k=m[1];return (/^(сла|slide)/.test(k)?'slide':/^(в|отв|qa)/.test(k)?'qa':'page')+'/'+m[2];
  }
  function smartSearch(q,limit=30) {
    const raw=basic(q).slice(0,200); if(!raw||limit<=0)return [];
    const ranked=new Map();
    function consider(s,penalty) {
      const path=direct(s);
      if(path) {
        const d=docs.find(doc=>doc.path===path);
        if(d){ranked.set(d.item,10000*penalty);return;}
      }
      const phrase=normalize(s);if(!phrase)return;
      const all=[...new Set(phrase.split(' '))];
      let tokens=all.filter(t=>!stop.has(t) && (t.length>1 || /\d/.test(t)));
      if(!tokens.length) tokens=all.filter(t=>!stop.has(t));
      if(!tokens.length && all.length===1 && phrase.length>=1)tokens=all;
      if(!tokens.length)return;
      if(tokens.length===1 && tokens[0].length===1) {
        for(const d of docs) if(d.title===tokens[0]) ranked.set(d.item,220*penalty);
        return;
      }
      const values=new Map();
      for(const token of tokens.slice(0,18)){
        const matches=new Map();
        const merge=(entries,score,primaryOnly=false)=>{
          if(!entries)return;
          for(const [i,w] of entries) {
            if(primaryOnly&&w<.8)continue;
            const candidate=score*w;
            if(candidate>(matches.get(i)||0))matches.set(i,candidate);
          }
        };
        const st=stem(token), numeric=/\d/.test(token), exact=post.get(token);
        merge(exact,1,token.length===1&&tokens.length===1);
        if(!numeric && token.length>=4 && st.length>=3)merge(stems.get(st),.92);
        if(!numeric && (token.length>=3 || tokens.length>1)){
          for(const alias of related.get(st)||[]) {
            merge(post.get(alias),.69);merge(stems.get(stem(alias)),.64);
          }
        }
        if(!numeric && token.length>=2){
          const fuzzy=token.length>=4 && token.length<=28 && !exact;
          for(const word of vocabulary){
            if(word.startsWith(token) && word!==token){
              if(token.length>=3 || !exact)merge(post.get(word),token.length>=3?.78:.51,token.length<4);
            } else if(fuzzy && !/\d/.test(word) && near(token,word,token.length>=8?2:1)){
              merge(post.get(word),.71);
            }
          }
        }
        for(const [i,v] of matches){
          if(!values.has(i))values.set(i,{sum:0,count:0,exact:0});
          const row=values.get(i);row.sum+=v;row.count++; if(v>=.85) row.exact++;
        }
      }
      const count=Math.min(18,tokens.length);
      for(const [i,r] of values){
        const d=docs[i];
        if(r.count<Math.ceil(count*.6))continue;
        let score=100*r.sum/count+22*r.count/count+7*r.exact/count;
        if(r.count===count)score+=25;
        if(d.title===phrase)score+=160;
        else if(d.title.startsWith(phrase+' '))score+=35;
        else if((' '+d.title+' ').includes(' '+phrase+' '))score+=21;
        if(d.kind==='room') {
          if(phrase.length>=5 && !post.has(phrase) && near(phrase,d.title,1)) score+=58;
          if(d.path==='room/'+phrase) score+=225;
          else if((phrase==='д4' && d.path==='room/ц4') || (phrase==='д2' && d.path==='room/п4'))score+=145;
          else if(!d.title.includes(phrase)) score-=13;
        }
        if(d.kind==='page')score-=15;
        if(d.kind==='term'&&count===1)score+=7;
        if(d.kind==='term' && /датчик|извещател|дым/.test(phrase) && /дым/.test(phrase) && d.title.includes('ип 212'))score+=49;
        if(d.kind==='term' && /^(пожарка|пожарная сигнализация)$/.test(phrase) && d.title==='пс')score+=35;
        if(d.kind==='term' && /^(охрана|охранка|охранная сигнализация)$/.test(phrase) && d.title==='ос')score+=72;
        if(d.kind==='term' && /^(аккумуляторы?|батаре[яиюй])$/.test(phrase) && d.title==='акб')score+=62;
        if(count>1&&d.kind==='qa')score+=6;
        if(d.kind==='power' && /нагруз|питан|акб|батар|автоном|ток|резерв|аккум/.test(phrase))score+=10;
        if(/^(budget|cost|estimate)$/.test(d.kind)&&/цен|стоим|смет/.test(phrase))score+=40;
        if(/нагруз|потреблен/.test(phrase)&&/батар|аккум|акб/.test(phrase)&&/нагруз|потреблен/.test(d.title)&&/батар|аккум|акб/.test(d.title))score+=45;
        if(phrase.length<=2 && count===1 && r.sum<.8 && post.has(phrase))continue;
        ranked.set(d.item,Math.max(ranked.get(d.item)||0,score*penalty));
      }
    }
    consider(raw,1);
    if(/[a-z]/.test(raw))consider(switchLayout(raw),.89);
    return [...ranked].sort((a,b)=>b[1]-a[1]).slice(0,limit).map(pair=>pair[0]);
  }
  global.makeSearchIndex=makeSearchIndex;
  global.smartSearch=smartSearch;
})(globalThis);
