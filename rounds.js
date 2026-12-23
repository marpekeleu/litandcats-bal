const guestsById={
28:['Андрей Николаевич Болконский','Андрей Болконский','Андрей|князь Андрей|Болконский|князь Андрей Болконский|Андрей Николаевич'],
35:['Борис Друбецкой','Борис Друбецкой','Борис|Друбецкой|Борис Друбецкий|Друбецкий'],
13:['Наталья Ильинична Ростова','Наташа Ростова','Наташа|Наталья|Наталья Ростова|Наталия Ростова|Наталья Ильинична|Ростова'],
19:['Фёдор Иванович Долохов','Фёдор Долохов','Фёдор|Долохов|Федор Иванович|Федя'],
29:['Марья Николаевна Болконская','Марья Болконская','Марья|Мария|Болконская|Мария Болконская|княжна Марья|княжна Марья Болконская|Мария Николаевна Болконская|Марья Николаевна'],
18:['Василий Денисов','Василий Денисов','Василий|Денисов|Василий Дмитриевич Денисов'],
8:['Пётр Кириллович Безухов','Пьер Безухов','Пьер|Петр|Безухов|Петр Безухов|Пьер Кириллович Безухов|Петр Кириллович'],
5:['Елена Васильевна Курагина (Элен)','Элен Курагина','Элен|Елена|Курагина|Элен Безухова|Елена Безухова|Елена Курагина|Елена Васильевна Курагина|Элен Васильевна Курагина|Елена Васильевна'],
42:['Михаил Илларионович Кутузов','Михаил Илларионович Кутузов','Кутузов|Михаил Кутузов|Михаил Илларионович'],
38:['Марья Дмитриевна Ахросимова','Марья Дмитриевна Ахросимова','Марья Дмитриевна|Мария Дмитриевна|Ахросимова|Мария Дмитриевна Ахросимова|Марья Ахросимова|Мария Ахросимова'],
41:['Александр I','Александр I','Александр|Александр первый|Александр 1|император Александр I|Александр Павлович|Александр І'],
25:['Платон Каратаев','Платон Каратаев','Платон|Каратаев']
}
const rounds=[
[28,'«…небольшого роста, весьма красивый молодой человек с определёнными и сухими чертами…»|«…с усталым, скучающим взглядом».'],
[35,'«…высокий белокурый юноша с правильными тонкими чертами спокойного и красивого лица».'],
[13,'«…черноглазая, с большим ртом, некрасивая, но живая девочка…»'],
[19,'«…верхняя губа энергически опускалась на крепкую нижнюю острым клином, и в углах образовывалось постоянно что-то вроде двух улыбок, по одной с каждой стороны…»'],
[29,'«…некрасивое, болезненное лицо».|«…из больших глаз её светились лучи доброго и робкого света».'],
[18,'«…маленький человечек с красным лицом, блестящими чёрными глазами, чёрными взлохмаченными усами и волосами».'],
[8,'«…умный и вместе робкий, наблюдательный и естественный взгляд».'],
[5,'«Мраморная красота», «неизменная улыбка».|«…как будто лак от всех тысяч взглядов, скользивших по её телу».'],
[42,'«Пухлое, изуродованное раной лицо», «орлиный нос».'],
[28,'«Я жил для славы. Так я жил для других и не почти, а совсем погубил свою жизнь. И с тех пор я стал спокоен, как живу для одного себя».','Разговор с Пьером в Богучарове после Аустерлица и смерти жены.'],
[38,'«И на печи лёжа умрёшь, и в сражении Бог помилует».','Героиня говорит о своих сыновьях, находящихся на военной службе.'],
[8,'«Ежели бы я был не я, а красивейший, умнейший и лучший человек в мире и был бы свободен, я бы сию минуту на коленях просил руки и любви вашей».','Разговор с Наташей после её несостоявшегося побега с Анатолем и разрыва с князем Андреем.'],
[29,'«Моё призвание другое — быть счастливой другим счастьем, счастьем любви и самопожертвования».','Размышления после того, как княжна застала Анатоля с мадемуазель Бурьен.'],
[19,'«За здоровье красивых женщин, Петруша, и их любовников…»','Провокационный тост на обеде в Английском клубе, предшествующий дуэли с Пьером.'],
[42,'«Потому и не начинаю, государь, что мы не на параде и не на Царицыном Лугу».','Ответ Александру I перед Аустерлицким сражением.'],
[41,'«Я помирюсь только тогда, когда ни одного вооружённого неприятеля не останется на моей земле».','Император узнаёт о вторжении Наполеона в Россию в 1812 году.'],
[25,'«Не тужи, дружок: час терпеть, а век жить!»','Герой утешает Пьера, оказавшегося во французском плену.'],
[28,'«…успехом дня мы обязаны более всего действию этой батареи и геройской стойкости капитана Тушина с его ротой».','После Шенграбенского сражения князь Андрей заступается за Тушина, которого несправедливо обвиняют в потере орудий.']
]
let progress={},current=0
try{progress=JSON.parse(localStorage.likReception||'{}')||{}}catch{}
function remember(){try{localStorage.likReception=JSON.stringify(progress)}catch{}}
function roundLinks(){
 return `<div class="row reception"><button onclick="beginRound(0)">Встретить гостей</button><button onclick="beginRound(1)">Подслушано на балу</button></div>`
}
const titles=['Узнай гостя по портрету','Подслушано на балу']
function beginRound(r){
 document.body.className='play welcome'
 const from=r*9,first=rounds.findIndex((q,i)=>i>=from&&i<from+9&&!progress[i])
 stage.innerHTML=`<section class="task"><div class="eyebrow">Раунд ${r+1}</div><h2>${titles[r]}</h2><p>${r?'Определите, кому принадлежат слова и при каких обстоятельствах они произнесены или мысленно сформулированы. Впишите имя, затем обсудите ситуацию и откройте контекст.':'Пора встречать гостей! Прочитайте, как Толстой описывает внешность гостя, и впишите имя. Если угадали, силуэт сменится портретом.'}</p><button class="primary" onclick="question(${first<0?from:first})">${first<0?'Посмотреть ответы':first===from?'Начать раунд':'Продолжить'} ${arrow}</button><div class="row links"><button onclick="plan()">К столам</button><button onclick="beginRound(${1-r})">Раунд ${2-r} · ${titles[1-r]}</button></div></section>`
 scrollTo(0,0)
}
function faceByNumber(number){
 let j=number-1
 for(let i=0;i<tables.length;i++){
 if(j<tables[i][1].length)return portrait(i,j)
 j-=tables[i][1].length
 }
}
const mystery='<div class="mystery" aria-label="Неизвестный гость"><svg viewBox="0 0 160 160" aria-hidden="true"><path fill="#142137" stroke="none" d="M1 161Q5 128 27 119L57 106Q64 100 59 87Q42 68 45 45C46 1 114 1 115 45Q118 68 101 87Q96 100 103 106L133 119Q155 128 159 161Z"/></svg><b>?</b></div>'
function question(i){
 current=i
 const [id,quote,context]=rounds[i],r=Number(i>=9),opened=!!progress[i],name=guestsById[id][r]
 const numbers=rounds.map((_,k)=>Math.floor(k/9)===r?`<button class="${i===k?'active':progress[k]?'done':''}" onclick="question(${k})" aria-label="Вопрос ${k+1}${progress[k]?', ответ открыт':''}">${k+1}</button>`:'').join('')
 document.body.className='play quiz'
 stage.innerHTML=`<section><div class="eyebrow">Раунд ${r+1}</div><h2>${titles[r]}</h2><nav>${numbers}</nav>
 <article class="invitation"><div class="who">${opened?faceByNumber(id):mystery}</div><div class="words">
 <div class="label">№ ${i+1} · ${r?'Чьи это слова?':'Кто перед вами?'}</div>
 <blockquote>${quote.split('|').join('<br><br>')}</blockquote>
 ${opened?`<h3 class="solution">${name}</h3>
 ${context?`<details><summary>Показать контекст</summary><p>${context}</p></details>`:''}
 <button class="primary" onclick="advance()">${i===8?'К раунду 2':i===17?'Завершить':'Дальше'} ${arrow}</button>
 <button class="retry" onclick="delete progress[current];remember();question(current)">Ответить заново</button>`:`
 <form onsubmit="guess(event)"><input id="guessName" aria-label="Имя гостя" placeholder="Имя гостя" autocomplete="off" required><button class="primary">Проверить</button></form>
 <div role="status" id="feedback"></div><div class="row"><button onclick="unveil('shown')">Показать ответ</button><button onclick="advance()">Пропустить →</button></div>`}
 </div></article>
 <div class="row links"><button onclick="${i?'question('+(i-1)+')':'beginRound(0)'}">← Назад</button><button onclick="plan()">Все столы</button><button onclick="beginRound(${1-r})">Раунд ${2-r}</button></div></section>`
 scrollTo(0,0)
 if(innerWidth>760)document.querySelector('#guessName')?.focus({preventScroll:true})
}
function guess(e){
 e.preventDefault()
 const field=document.getElementById('guessName')
 const [fullName,shortName,variants]=guestsById[rounds[current][0]]
 if([fullName,shortName,...variants.split('|')].map(norm).includes(norm(field.value)))return unveil('solved')
 document.getElementById('feedback').textContent='Попробуйте ещё раз.'
 field.select()
}
function unveil(state){progress[current]=state;remember();question(current)}
function advance(){
 if(current===8)return beginRound(1)
 if(current<17)return question(current+1)
 const gaps=rounds.map((_,i)=>progress[i]?null:i).filter(i=>i!==null)
 document.body.className='play welcome'
 stage.innerHTML=`<section class="task"><div class="eyebrow">Новогодний бал</div><h2>${gaps.length?'Пропущенные вопросы':'Все цитаты разобраны!'}</h2><p>Разобрано ${18-gaps.length} из 18</p><div class="row">${gaps.map(i=>`<button onclick="question(${i})">№ ${i+1}</button>`).join('')}</div><button class="primary" onclick="plan()">Вернуться к гостям</button>${roundLinks()}</section>`
 scrollTo(0,0)
}
