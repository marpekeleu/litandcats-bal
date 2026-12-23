let answers={},t=0,g=0,ctx,timer
try{
 if(localStorage.balLIK2)answers=JSON.parse(localStorage.balLIK2)
 else {const old=JSON.parse(localStorage.balLIK||'{}')
 for(const [k,v] of Object.entries(old)){
 const [i,j]=k.split('-').map(Number)
 if(i===5&&j===4)continue
 answers[i===5&&j>4?'5-'+(j-1):k]=v
 }}
}catch{}
function save(){try{localStorage.balLIK2=JSON.stringify(answers)}catch{}}
const total=tables.reduce((sum,[,list])=>sum+list.length,0)
const count=()=>Object.keys(answers).length
const key=(i,j)=>i+'-'+j
const done=i=>tables[i][1].every((_,j)=>answers[key(i,j)])
const arrow='<svg viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>'
if(!document.documentElement.requestFullscreen)full.remove()
for(let i=0;i<80;i++){const d=document.createElement('i'),r=Math.random()*3+1;d.style.cssText='left:'+Math.random()*100+'%;width:'+r+'px;height:'+r+'px;animation-duration:'+(9+Math.random()*20)+'s;animation-delay:-'+Math.random()*30+'s';snow.append(d)}
function home(){
 document.body.className='';scrollTo(0,0)
 stage.innerHTML=`<section class="intro"><div class="eyebrow">Л. Н. Толстой «Война и мир»</div><h1>Новогодний<span><b>✦</b>бал<b>✦</b></span></h1><button class="primary" onclick="enterBall()">Войти в зал ${arrow}</button></section><div class="foot">7 столов <em>✦</em> ${total} гостей</div>`
}

function restartBall(){
 answers={};t=0;g=0;save();progress={};remember()
 document.getElementById('reset').close()
 home()
}
function enterBall(){
 if(document.body.classList.contains('opening'))return
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return welcome()
 document.body.classList.add('opening')
 stage.inert=true
 document.querySelector('header').inert=true
 setTimeout(welcome,540)
 setTimeout(()=>{
  document.body.classList.remove('opening')
  stage.inert=false
  document.querySelector('header').inert=false
 },1850)
}
function welcome(){
 document.body.classList.add('play','welcome')
 let next=tables.findIndex((a,k)=>!done(k))
 stage.innerHTML=`<section class="task"><div class="eyebrow">Рассадка</div><h2>Рассадите гостей</h2>
 <p>Прочитайте описание гостя и впишите его имя. После верного ответа за столом появятся имя и портрет гостя. Сложное место можно пропустить и вернуться к нему позже.</p>
 <button class="primary" onclick="${next<0?'plan()':'go('+next+')'}">${next<0?'Все гости':count()?'Продолжить рассадку':'К первому столу'} ${arrow}</button>
 ${count()&&next>=0?'<button class="overview" onclick="plan()">Все столы · '+count()+'/'+total+'</button>':''}${roundLinks()}</section>`
}
function portrait(i,j){
 const index=[0,5,8,17,26,33,40][i]+j
 const [x,y,w]=stills[index]
 const src='portraits/'+String(index+1).padStart(2,'0')+'.jpg'
 return `<span title="${tables[i][1][j][0]}" class="portrait"><img src="${src}" alt="${tables[i][1][j][0]}" style="width:${10000/w}%;transform:translate(-${x}%,-${y}%)"></span>`
}
function board(i){
 const [name,list]=tables[i],mid=[2,2,4,4,3,3,8][i]
 const places=list.map(([n,h],j)=>`<button class="seat ${answers[key(i,j)]?'filled':''} ${j===g?'selected':''}" onclick="go(${i},${j})">${answers[key(i,j)]?portrait(i,j)+'<span>'+n+'</span>':'<span class="empty">?</span>Место '+(j+1)}</button>`)
 return `<div class="settings ${i===6?'long':''}"><div class="row">${places.slice(0,mid).join('')}</div><div class="table" style="background:${palette[i]}"><em>✧</em>${name}<em>✧</em></div><div class="row">${places.slice(mid).join('')}</div></div>`
}
function plan(){
 document.body.className='play gallery'
 stage.innerHTML=`<section><h2>${count()===total?'Все гости на местах!':'Гости бала'}</h2><p>На местах · ${count()} из ${total}</p>${roundLinks()}<div class="groups">${tables.map(([name,list],i)=>`<button class="group" onclick="go(${i})" style="--tone:${palette[i]}"><strong>${name}</strong><span class="guests">${list.map((_,j)=>answers[key(i,j)]?portrait(i,j):'<span class="empty">?</span>').join('')}</span>${list.filter((_,j)=>answers[key(i,j)]).length} из ${list.length}</button>`).join('')}</div><button onclick="home()">К приглашению</button></section>`
 scrollTo(0,0)
}
function go(i,j){
 if(document.body.className!=='play'||i!==t)scrollTo(0,0);document.body.className='play'
 t=i;const list=tables[i][1]
 g=j??list.findIndex((a,k)=>!answers[key(t,k)])
 const filled=answers[key(t,g)]
 stage.innerHTML=`<section><div class="label">Стол ${i+1} из 7</div><nav>${tables.map(([n],k)=>`<button title="${n}" aria-label="${n}" class="${i===k?'active':done(k)?'done':''}" onclick="go(${k})">${done(k)?'✓':k+1}</button>`).join('<i></i>')}</nav>
 ${board(i)}
 ${g<0?`<p>Все гости за этим столом на местах!</p><button class="primary" onclick="${count()===total?'beginRound(0)':'nextTable()'}">${count()===total?'Встретить гостей':'Следующий стол'} ${arrow}</button>`:`
 <article><div class="label">Место ${g+1} из ${list.length}</div><h3>${list[g][1]}</h3>
 ${filled?`${portrait(t,g)}<h2>${list[g][0]}</h2><button onclick="erase()">Вписать заново</button><button onclick="go(t)">К столу</button>`:`
 <form onsubmit="check(event)"><input id="guest" aria-label="Имя гостя" placeholder="Имя гостя" autocomplete="off" required><button class="primary">Проверить</button></form>
 <div id="msg" role="status"></div><div class="row"><button onclick="reveal()">Показать ответ</button><button onclick="skip()">Пропустить →</button></div>`}</article>`}
 <div class="row links">${i?'<button onclick="go(t-1)">← Назад</button>':''}<button onclick="plan()">Все столы · ${count()}/${total}</button>${i<6?'<button onclick="go(t+1)">Дальше →</button>':''}</div></section>`
 if(innerWidth>760)document.querySelector('input')?.focus({preventScroll:true})
}
function erase(){delete answers[key(t,g)];save();go(t,g)}
function nextTable(){for(let k=1;k<=7;k++)if(!done((t+k)%7))return go((t+k)%7);plan()}
function skip(){let l=tables[t][1].length;for(let k=1;k<l;k++){let j=(g+k)%l;if(!answers[key(t,j)])return go(t,j)}nextTable()}
function reveal(){answers[key(t,g)]=true;save();done(t)?go(t):skip()}
const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^а-яіa-z0-9]+/g,' ').trim()
function check(e){
 e.preventDefault()
 let n=norm(tables[t][1][g][0]),a=norm(guest.value)
 const alt=[['Василий Курагин','Алина Курагина','Ипполит Курагин','Анатоль Курагин|Анатолий','Элен Курагина|Елена|Элен Безухова'],['Кирилл Безухов','Катерина|Екатерина|Катишь','Пьер|Петр|Пьер Безухов|Петр Кириллович|Петр Безухов'],['Илья Ростов','Наталья Кирилловна|Наталья Кирилловна Ростова|Наталья','Дядюшка|Михаил Никанорович','','Наташа Ростова|Наталья|Наталья Ильинична Ростова','Николай Ростов','Вера Ростова|Вера Берг','Софья|Соня Ростова','Петр|Петя Ростов'],['Денисов','Долохов','','Несвицкий','Тушин','Тимохин','','Каратаев','Щербатый'],['Лиза|Лиза Болконская|Елизавета Болконская','Андрей Болконский|Андрей Николаевич','Марья Болконская|Мария|Маша','Николай Болконский','Николай|Николай Андреевич Болконский','Бурьен|Амели'],['Берг','Борис','Жюли','Анна Павловна','Марья Дмитриевна','Иосиф Алексеевич','Анна Михайловна'],['Александр I|Александр І|Александр первый|Александр 1','Кутузов','','Барклай|Барклай де Толли','','','','','Наполеон']]
 let options=[n,t===6?norm(oldNames[g]):n,...(alt[t][g]||'').split('|').map(norm)]
 if(t===6&&g===15)options.push('макк','карл мак','генерал мак','генерал макк','карл мак фон лейберих','карл макк фон лейберих')
 const words=n.split(' ')
 if(t!==6&&words.length>1&&!['князь','княжна','капитан','виконт','мадемуазель'].includes(words[0])&&!(t===5&&[3,6].includes(g)))options.push(words[0])
 if(t>=3&&words.length>1&&!(t===4&&g===3)&&n!=='александр i'&&!n.endsWith('толли'))options.push(words.at(-1))
 const family=['курагин','безухов','ростов','','болконский'][t]
 if(family&&((t===0&&g===0)||(t===1&&g===0)||(t===2&&g===0)||(t===4&&g===3)))options.push(n+' '+family)
 if(a&&options.includes(a))reveal()
 else{msg.textContent='Попробуйте ещё раз или откройте ответ.';guest.select()}
}
function music(){
 if(ctx){clearInterval(timer);ctx.close();ctx=null;waves.setAttribute('d','M16 10l5 5m0-5-5 5');sound.ariaLabel='Включить музыку';return}
 ctx=new AudioContext();let beat=0;waves.setAttribute('d','M16 9q3 3 0 6m3-9q6 6 0 12');sound.ariaLabel='Выключить музыку'
 const tune=[76,79,83,81,79,76,74,78,81,79,78,74,72,76,79,83,81,79,78,75,71,75,78,81]
 function play(){let k=beat%24;for(let m of [tune[k],[52,48,50,47,48,45,47,47][Math.floor(k/3)]+(k%3?12:0)]){
 let o=ctx.createOscillator(),v=ctx.createGain(),now=ctx.currentTime;o.frequency.value=440*2**((m-69)/12);v.gain.setValueAtTime(0,now);v.gain.linearRampToValueAtTime(.043,now+.03);v.gain.exponentialRampToValueAtTime(.0001,now+1.6);o.connect(v).connect(ctx.destination);o.start();o.stop(now+1.7)}beat++}
 play();timer=setInterval(play,490)
}
home()
const palette=['#76518f','#266d67','#94435b','#475e74','#385d88','#995c34','#386451']
