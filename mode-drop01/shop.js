// Код, заголовок, пояснение, действие с иллюстрацией и обратное действие.
const atelier={
400:['Бирка перекосилась','Магазин не смог разобрать запрос. Проверьте адрес страницы или найдите вещь по названию.','Выровнять бирку','Перекосить бирку'],
401:['Где ваш пропуск?','В этот раздел входят по личному пропуску. В демоверсии вход в аккаунт отключён. Вся коллекция открыта без регистрации.','Перевернуть пропуск','Показать лицевую сторону'],
403:['За кулисами','Здесь команда готовит следующий показ. Доступ в служебный раздел закрыт, а вещи с подиума уже в каталоге.','Застегнуть молнию','Расстегнуть молнию'],
404:['Только вешалка','По этому адресу ничего нет. Возможно, страница переехала или в ссылке закралась опечатка. Попробуйте поиск по коллекции.','Повесить футболку','Снять футболку'],
405:['Не с той ноги','Страница не поддерживает это действие. Откройте каталог и выберите товар заново.','Развернуть кеды','Повернуть обратно'],
410:['Ушло в архив','Эта страница снята с публикации навсегда. Загляните в новинки, чтобы найти вещи из текущего дропа.','Открыть архив','Закрыть архив'],
429:['Слишком много слоёв','Магазин получил слишком много запросов подряд. Сделайте небольшую паузу перед следующей попыткой.','Снять лишние слои','Надеть всё сразу'],
500:['Пуговица отлетела','На стороне магазина произошла ошибка. Попробуйте открыть страницу позже. Посмотреть корзину можно прямо здесь.','Пришить пуговицу','Распустить нитку'],
502:['Пряжка не сошлась','Один из серверов получил неверный ответ от другого. Подождите немного, прежде чем открывать страницу снова.','Соединить пряжку','Разъединить пряжку'],
503:['На подгонке','Магазин временно недоступен. Пока витрина на примерке, можно свериться с таблицей размеров.','Снять мерки','Убрать сантиметр'],
504:['Показ задерживается','Сервер слишком долго ждал ответа. Если вы оформляли заказ, проверьте корзину перед новой попыткой.','Перевернуть часы','Перевернуть ещё раз']}
const atelierCodes=Object.keys(atelier)
const errorLink=k=>'#error-'+k
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const bars=repeat(27,i=>`<path d="M${i*5} 0v34" stroke-width="${[1,3,2,4,2][i%5]}"/>`)
const marks=repeat(18,i=>`<path d="M${i*14} 0v${i%3?9:19}" stroke-width="2"/>`)
const tee='<path d="M156 129l-65 24-49 74 61 35 21-31v127h172V231l21 31 61-35-49-74-65-24q-54 74-108 0Z"/><path fill="none" stroke-dasharray="4 6" stroke-width="2" d="M145 135q65 88 130 0M125 344h170M51 216l58 34m260-34-58 34"/>'
const shoe='<path fill="#faf9f5" d="M-131 38l4-71q0-30 23-19 26 37 63 0l17-18 77 63q83 14 83 45Z"/><path d="M-131 23h267v29h-267Z" fill="currentColor"/><path d="M-21-47l-16 21m37-6-16 21m38-6L7 3M-125-12q34-4 49 34" fill="none"/>'
const drawings={
400:`<path d="M216 112Q38 2 157 19T211 90" fill="none"/><g class="move" style="transform-origin:210px 95px"><path fill="#faf9f5" d="M102 129l57-66h102l57 66v225H102Z"/><circle cx="210" cy="94" r="13" class="paper"/><text x="210" y="188" font-size="46">DROP</text><g transform="translate(145 213)">${bars}</g><text x="210" y="313" font-size="40">???</text></g>`,
401:`<path d="M120 15l75 127h30L300 15h-45l-45 89-45-89Z" fill="currentColor"/><g class="move"><rect x="76" y="128" width="268" height="207" rx="18" fill="#faf9f5"/><rect x="180" y="141" width="60" height="10" rx="5"/><g class="hide"><circle cx="151" cy="215" r="29" class="paper"/><path d="M104 285q4-77 94 0Z" fill="currentColor"/><path d="M222 212h88m-88 30h68m-68 30h46"/></g><g class="reveal"><text x="210" y="224" font-size="33">GUEST</text><g transform="translate(145 247)">${bars}</g></g></g>`,
403:`<path stroke-width="36" d="M210 37v329"/><path stroke="#faf9f5" stroke-dasharray="4 10" stroke-width="15" d="M202 40v323M218 47v317"/><g class="gap"><path d="M210 245L80 25h260Z" class="paper" stroke="none"/>${[-1,1].map(s=>`<g transform="rotate(${s*30} 210 245)"><path d="M210 245V13" stroke-width="32"/><path d="M210 245V13" stroke-dasharray="4 10" stroke-width="14" stroke="#faf9f5"/></g>`).join('')}</g><g class="move"><path fill="#faf9f5" d="M163 212h94l-17 73h-60Z"/><rect fill="currentColor" x="188" y="236" width="44" height="116" rx="19"/><circle class="paper" cx="210" cy="323" r="10"/></g>`,
404:`<path d="M176 83a35 35 0 1 1 47 33q-13 6-13 30L55 230q-33 25 6 25h298q39 0 6-25l-155-84" fill="none" stroke-width="11"/><g class="reveal" fill="#faf9f5">${tee}<text x="210" y="260" font-size="48">DM</text></g>`,
405:`<g transform="translate(210 126) rotate(-10)">${shoe}</g><g transform="translate(210 276) rotate(-10)"><g class="move">${shoe}</g></g>`,
410:`<rect x="77" y="160" width="266" height="180" rx="5" fill="#faf9f5"/><rect x="147" y="211" width="126" height="75" class="paper"/><text x="210" y="259" font-size="29">№ 01</text><g class="reveal"><path d="M115 153q15-60 93-57t93 57Z" fill="currentColor"/><path d="M121 126h168" stroke="#faf9f5" stroke-dasharray="5 9"/></g><g class="move"><rect x="61" y="114" width="298" height="60" rx="5" fill="currentColor"/><path stroke="#faf9f5" d="M184 142h52"/></g>`,
429:repeat(4,i=>`<g transform="translate(0 ${100-i*32}) scale(1 .72)"><g fill="${['#faf9f5','#222','#aaa','#faf9f5'][i]}" class="${i?'hide':''}" style="transition-delay:${i*45}ms">${tee}</g></g>`),
500:`<path class="hide" d="M18 331Q111 179 82 310T208 214" fill="none"/><g class="move"><circle cx="210" cy="192" r="131" fill="#faf9f5"/><circle cx="210" cy="192" r="108" class="paper"/>${[[-1,-1],[-1,1],[1,-1],[1,1]].map(([x,y])=>`<circle cx="${210+x*36}" cy="${192+y*36}" r="14" fill="currentColor"/>`).join('')}<path class="reveal" d="M174 156l72 72m0-72-72 72" stroke-width="13"/></g>`,
502:`<g class="move"><path d="M12 142h80v112H12Z" fill="currentColor"/><path fill="#faf9f5" d="M59 123h54v18l72 4-17 21h-55v20h66v24h-66v20h55l17 21-72 4v18H59Z"/></g><g class="socket"><path d="M325 142h83v112h-83Z" fill="currentColor"/><rect x="238" y="123" width="123" height="150" rx="14" fill="#faf9f5"/><rect x="263" y="158" width="55" height="80" rx="11" fill="currentColor"/></g>`,
503:`<path d="M210 272v90m-62 0h124M195 74V38h30v36"/><path fill="#faf9f5" d="M178 57h64q-3 27 61 44-53 93 9 193H108q62-101 9-193 64-17 61-44Z"/><path stroke-dasharray="4 8" stroke-width="2" fill="none" d="M210 59v231M148 95q65 73 4 197m120-197q-65 73-4 197"/><g class="reveal" transform="rotate(-12 210 194)"><rect x="75" y="170" width="270" height="49" fill="#d5d5d5"/><g transform="translate(90 172)">${marks}</g></g>`,
504:`<g class="move"><path fill="#faf9f5" d="M107 67Q107 161 191 198 107 235 107 329H313Q313 235 229 198 313 161 313 67Z"/><path fill="currentColor" d="M138 119h144l-72 69ZM145 310l65-32 65 32Z"/><path d="M210 193v82" stroke-dasharray="3 11"/><path stroke-width="23" d="M91 57h238M91 339h238"/></g>`
}
const tagRules=".print .paper{fill:#faf9f5}\n.print text{stroke:none;fill:currentColor;font-family:Arial,sans-serif;font-weight:800;text-anchor:middle}\n.print .move,.print .hide,.print .reveal,.print .socket,.print .gap{transform-origin:210px 200px;transition:transform .65s cubic-bezier(.22,.85,.3,1.08),opacity .38s}\n.print .reveal,.played .hide{opacity:0}\n.played .reveal{opacity:1}\n.art400 .move{transform:rotate(-19deg)}\n.played .art400 .move{transform:rotate(0)}\n.played .art401 .move{transform:scaleX(-1)}\n.art401 .reveal{transform:scaleX(-1)}\n.art403 .gap{transform-origin:210px 245px}\n.played .art403 .gap{transform:translateY(-165px) scale(.2)}\n.played .art403 .move{transform:translateY(-165px)}\n.art404 .reveal{transform:translateY(45px) scale(.86)}\n.played .art404 .reveal{transform:none}\n.art405 .move{transform-origin:0 0;transform:scaleX(-1)}\n.played .art405 .move{transform:scaleX(1)}\n.played .art410 .move{transform:translateY(-80px) rotate(-8deg)}\n.played .art429 .hide{transform:translateY(-100px) rotate(22deg)}\n.art500 .move{transform:translate(31px,42px) rotate(40deg)}\n.played .art500 .move{transform:none}\n.played .art502 .move{transform:translateX(64px)}\n.played .art502 .socket{transform:translateX(-64px)}\n.art503 .reveal{transform:translateX(-62px) rotate(9deg)}\n.played .art503 .reveal{transform:rotate(-12deg)}\n.played .art504 .move{transform:rotate(180deg)}\n"
function tag(k,played=false){
 const serial=String(atelierCodes.indexOf(k)+1).padStart(2,'0')
 const barcode=repeat(51,i=>{
 const w=[1,3,2,4,1][(Number(k)*(i+1)+i*i+Number(k[i%3]))%5]
 return '<rect x="'+(42+i*5)+'" y="522" width="'+w+'" height="37"/>'
 })
 return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" class="labelArt${played?' played':''}" viewBox="0 0 420 608" aria-hidden="true">
 <path fill="#faf9f5" stroke="#151515" stroke-width="2" fill-rule="evenodd" d="M66 3H354L417 66V604H3V66ZM210 28a13 13 0 1 0 .01 0Z"/>
 <g stroke="#151515" fill="none"><circle cx="210" cy="41" r="20" stroke-width="3"/><path d="M21 98H399M21 489H399" stroke-width="2"/><path d="M15 70L71 15H349L405 70V592H15Z" stroke-dasharray="6 5"/></g>
 <g fill="#151515" stroke="none" font-family="Arial,sans-serif" font-weight="bold">
 <text x="35" y="82" font-size="24" letter-spacing="-1.6">daniil.mode</text>
 <text x="385" y="81" font-size="16" text-anchor="end">ATELIER / ${serial}</text>
 ${barcode}<text x="41" y="579" font-family="monospace" font-size="14" letter-spacing="3">DM 2027 01 ${k} ${serial}</text>
 <text x="385" y="560" text-anchor="end" font-size="50" letter-spacing="-3">${k}</text>
 </g><g transform="translate(22 113) scale(.895)" stroke="#151515" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" color="#151515" class="print art${k}">${drawings[k]}</g></svg>`
}
function exhibit(k){
 return `<a href="${errorLink(k)}"><span>${tag(k)}</span><b>${k}</b> ${atelier[k][0]}</a>`
}
function archive(){
 show('errors','Ателье ошибок',btn('random','Случайная бирка','randomTag')+'<div class="exhibits">'+atelierCodes.map(exhibit).join('')+'</div>')
}
function saveTag(k,on){
 const css=tagRules
 const svg=tag(k,on).replace('<path',()=>'<style>'+css+'</style><path')
 const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}))
 const link=document.createElement('a')
 link.href=url
 link.download='daniil-mode-'+k+(on?'-02':'-01')+'.svg'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(url),30000)
}

function errorPage(k){
 const [title,copy,play,undo]=atelier[k], index=atelierCodes.indexOf(k)
 const secondary=({400:['search','Найти вещь'],401:['about','О бренде'],403:['new','Новинки'],404:['search','Поиск'],405:['cart','Корзина'],410:['new','Новинки'],429:['favorites','Избранное'],500:['cart','Корзина'],502:['search','Поиск'],503:['sizes','Таблица размеров'],504:['cart','Проверить корзину']})[k]
 const jump=(n,label)=>`<a href="${errorLink(atelierCodes[(index+n+11)%11])}" aria-label="${label}">${icon('arrow')}</a>`
 document.title=k+' · '+errors[k]+' — daniil.mode2027'
 $('#atelierPage').innerHTML=`<section class="atelier">
 <div class="poster">
 <div class="stamp"><span>DROP 01</span><span>${String(index+1).padStart(2,'0')} / 11</span></div>
 <button class="toy" aria-pressed="false"><span class="hang">${tag(k)}</span><span class="play">${play}</span></button></div>
 <div class="caption"><div class="technical">${threadStar}${errors[k]}</div><div class="status">${k}</div>
 <h1>${title}</h1><p>${copy}</p>
 <div class="escape">${btn('catalog','В каталог '+icon('arrow'),'primary')}${btn(...secondary,'link')}</div></div>
 </section><div class="tour"><div>${jump(-1,'Предыдущая ошибка')}${btn('errors','Все ошибки · 11')}${jump(1,'Следующая ошибка')}</div>
 <button class="saveTag"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>Сохранить бирку · SVG</button></div>`
 const toy=$('.toy')
 $('.saveTag').onclick=()=>saveTag(k,toy.classList.contains('played'))
 toy.onclick=()=>{
 const on=toy.classList.toggle('played')
 toy.setAttribute('aria-pressed',String(on))
 $('.play').textContent=on?undo:play
 }
 sync()
}

const $=s=>document.querySelector(s)
const threadStar=$('.thread-star').outerHTML
$('.logo').insertAdjacentHTML('afterbegin',threadStar)
const icons={
 down:'M6 9l6 6 6-6',menu:'M2 8h20M2 16h20',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 heart:'M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-7 10-10 13Z',
 bag:'M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3',
 arrow:'M2 12h19m-7-7 7 7-7 7',close:'M5 5l14 14M19 5 5 19',sort:'M7 3v18m-4-4 4 4 4-4M17 21V3m-4 4 4-4 4 4'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const cats=['Все','Одежда','Обувь','Аксессуары','Новинки']
const measures=[
 [['Размер','Грудь, см','Талия, см'],['XS','80–85','62–67'],['S','86–91','68–73'],['M','92–97','74–79'],['L','98–103','80–85'],['XL','104–110','86–92']],
 [['EU','Стопа, см'],['37','23,5'],['38','24'],['39','24,5'],['40','25,5'],['41','26'],['42','26,5'],['43','27,5'],['44','28']],
 [['Размер','Обхват головы, см'],['OS','54–60']]]
const goods=[
 ['Зип-худи Shadow',8900,1,'Графит','Худи на молнии из плотного хлопкового футера. Выстиранный оттенок подчёркивает швы, а широкая резинка собирает объём у пояса.','кофта толстовка черный'],
 ['Ветровка Air Shell',12400,1,'Молочный','Лёгкая нейлоновая куртка с высокой стойкой. Шнур по низу позволяет менять силуэт поверх футболки или свитера.','белая'],
 ['Кроссовки Orbit',14900,2,'Серебро','Воздушная сетка, серебристые накладки и рельефная подошва из ЭВА. Мягкий кант облегает щиколотку.','серые кеды'],
 ['Джинсы Wide 02',9900,1,'Голубой','Широкие прямые джинсы из хлопкового денима с высветленными участками. Средняя посадка и пять карманов.','брюки синие'],
 ['Футболка Base',3900,1,'Чёрный','Свободная футболка со спущенным плечом. Плотное хлопковое джерси держит форму, широкий рукав доходит до локтя.','оверсайз'],
 ['Свитер Knit',7900,1,'Бордо','Объёмная вязка из смеси шерсти и хлопка. Круглый ворот и длинные манжеты связаны резинкой.','кофта красный джемпер'],
 ['Брюки Field',9500,1,'Хаки','Свободные карго из хлопкового твила. Боковые карманы с клапанами расположены чуть выше колена.','зеленый'],
 ['Дерби Block',15900,2,'Чёрный','Гладкая кожа, округлый мыс и открытая шнуровка. Высокая резиновая подошва с глубоким протектором.','туфли ботинки'],
 ['Кепка Fade',3200,3,'Угольный','Шесть панелей из выстиранного хлопка и изогнутый козырёк. Обхват регулируется ремешком сзади.','бейсболка черная']
].map(([name,price,cat,color,desc,keys],id)=>({name,price,cat,color,desc,keys,id,sizes:measures[cat-1].slice(1).map(r=>r[0])}))
const panel=$('#panel'),guide=$('#guide'),money=n=>new Intl.NumberFormat('ru-RU',{useGrouping:'always',minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2}).format(n)+'\u00a0₽'
document.querySelectorAll('.spot').forEach(button=>{
 const g=goods[Number(button.dataset.id)]
 button.setAttribute('aria-label',g.name+', '+money(g.price))
 button.innerHTML='+<span>'+g.name+'<b>'+money(g.price)+'</b></span>'
})
function read(key,test){try{return JSON.parse(localStorage.getItem('dm27'+key)).filter(test)}catch{return []}}
const saved=read('bag',r=>r&&Number.isInteger(r.id)&&goods[r.id]?.sizes.includes(r.size)&&Number.isInteger(r.n)&&r.n>0&&r.n<=99)
const cart=[]
for(const {id,size,n} of saved){
 const row=cart.find(r=>r.id===id&&r.size===size)
 if(row)row.n=Math.min(row.n+n,99)
 else cart.push({id,size,n})
}
let fav=[...new Set(read('fav',i=>Number.isInteger(i)&&goods[i]))]
let category=0,current=0,size='',view='',removed=null
const amount=()=>cart.reduce((n,r)=>n+r.n,0)
const stars=()=>document.querySelector('header [data-a=favorites]')
const fit=$('#fit'), sort=$('#sort')
fit.innerHTML='<option value="">Все размеры</option>'+measures.map((group,i)=>
 '<optgroup label="'+cats[i+1]+'">'+group.slice(1).map(([v])=>'<option>'+v+'</option>').join('')+'</optgroup>').join('')
const sum=()=>cart.reduce((s,r)=>s+goods[r.id].price*r.n,0)
const btn=(a,t,c='',id='')=>`<button type="button" class="${c}" data-a="${a}" data-id="${id}">${t}</button>`
const close='<button type="button" data-a="close" aria-label="Закрыть">'+icon('close')+'</button>'
const persisted={bag:JSON.stringify(cart),fav:JSON.stringify(fav)}
function sync(){
 for(const [key,value] of Object.entries({bag:cart,fav})){
  const json=JSON.stringify(value)
  if(persisted[key]!==json){
   try{localStorage.setItem('dm27'+key,json);persisted[key]=json}catch{}
  }
 }
 $('#count').textContent=amount()
 $('#count').parentElement.setAttribute('aria-label','Корзина, товаров '+$('#count').textContent)
 stars().classList.toggle('active',!!fav.length)
 stars().setAttribute('aria-label',fav.length?'Избранное, товаров '+fav.length:'Избранное')
 document.querySelectorAll('[data-a=fav]').forEach(b=>{let yes=fav.includes(+b.dataset.id);b.classList.toggle('active',yes);b.setAttribute('aria-pressed',yes);b.setAttribute('aria-label',(yes?'Убрать из избранного · ':'В избранное · ')+goods[+b.dataset.id].name)})
}
// Each square of the catalogue sheet is 418 px wide. Keep the mark in the
// same coordinate system as the fabric, including during detail zoom.
const artwork=[
 // centre x, centre y, width, rotation, thread colour
 [256,201,54,-3,'#f8f6ee'],   // Shadow
 [256,164,50, 3,'#22221f'],   // Air Shell
 [214,216,64, 5,'#fffef9'],   // Orbit
 [255, 78,41,-5,'#fff9e6'],   // Wide
 [209,145,116,0,'#f6f5ee'],   // Base
 [262,126,54, 4,'#f5e6cf'],   // Knit
 [277,166,43,-5,'#f6f4e3'],   // Field
 [109,189,42,-3,'#dddcd5'],   // Block
 [222,171,78,11,'#f9f8ef']    // Fade
]
function pic(i,big=''){
 const [x,y,w,angle,ink]=artwork[i]
 const pct=n=>(100*n/418).toFixed(3)+'%'
 const style=`background-position:${i%3*50}% ${Math.floor(i/3)*50}%;--x:${pct(x)};--y:${pct(y)};--width:${pct(w)};--turn:${angle}deg;color:${ink}`
 return `<span class="photo ${big}" aria-hidden="true"><span class="item" style="${style}">${threadStar}</span></span>`
}



// Outline each item on the original 418 × 418 catalogue sheet for the
// layered editorial compositions. The existing logo stays with its garment.
const outlines=[
 'M206 12Q239 20 256 48Q282 94 256 112L256 115L263 121L290 133L304 147L321 178L325 181L370 274L388 336L385 369L382 376L372 382L372 400L341 403L336 386L330 386L316 372L311 372L306 377L304 393L301 397Q212 386 117 397L114 393L112 377L104 368L89 385L81 387L76 403L46 400L45 380L39 378L31 364L29 328L35 303L46 276L72 221L118 142L127 134L157 120L162 115L162 111Q131 95 163 49Q182 22 206 12Z',
 'M203 23L241 25L256 31L260 73L276 80L275 82L279 84L300 92L301 95L305 96L304 99L307 98L310 101L319 116L323 130L325 129L328 133L335 147L340 163L343 165L366 225L395 316L387 363L379 382L373 388L370 401L331 401L328 388L318 379L311 365L308 351L300 359L295 360L294 370L288 371L267 367L226 370L160 367L134 369L128 373L124 373L125 370L122 368L124 366L123 360L110 352L102 375L90 388L87 400L48 401L46 391L35 375L23 336L23 311L45 235L53 221L53 215L75 162L106 103L117 92L129 88L131 85L134 86L135 83L158 73L159 44L162 32L174 26Z',
 'M181 118L193 121L210 142L222 145L227 157L239 159L247 172L256 174L262 184L274 185L280 194L304 202L317 212L362 214L374 214L383 222L389 240L385 258L379 265L369 271L361 280L352 280L351 285L337 291L311 296L261 299L218 295L164 288L114 302L76 300L56 289L38 276L30 256L42 241L49 239L48 223L59 218L62 209L69 206L70 187L77 164L67 148L68 130L75 124L86 125L89 130L87 149L95 144L110 144L115 148L124 167L130 170L144 171L165 161L169 148L185 135L185 133L178 132L173 127L173 121Z',
 'M150 14L207 17L268 14L271 33L277 47L275 52L279 54L282 66L280 70L283 70L285 78L300 151L322 290L326 344L323 381L318 404L221 404L219 401L212 352L212 201L209 171L206 173L205 189L205 356L204 375L198 402L197 404L99 403L91 362L96 281L127 102L139 53L142 51L143 37L145 34L147 37L148 34L146 31Z',
 'M172 29L198 36L230 35L249 29L302 58L346 112L402 202L403 206L398 211L345 255L329 265L323 262L331 363L331 391L329 392L249 392L220 388L188 391L143 389L114 393L87 391L88 330L96 262L90 265L79 259L19 211L16 205L30 179L69 119L108 69L123 55Z',
 'M172 32L205 39L226 38L248 32L262 44L299 63L314 82L332 121L337 126L341 141L361 184L376 226L390 280L391 316L387 340L380 356L370 367L367 388L331 389L326 370L316 363L309 352L304 353L296 377L292 380L251 373L222 371L174 372L120 379L111 353L106 346L98 360L88 368L82 389L46 387L44 369L36 360L27 340L23 322L22 297L26 265L40 224L80 126L88 115L108 75L122 61L154 46Z',
 'M154 14L191 17L264 14L267 18L270 35L289 88L297 124L302 133L303 143L297 142L306 149L315 182L315 186L310 191L310 196L324 271L333 349L332 369L323 401L223 402L217 380L213 342L213 234L210 191L207 191L205 224L206 331L202 376L195 402L96 401L94 399L85 344L90 321L90 302L106 196L106 190L101 185L112 146L118 136L117 130L120 126L129 88L143 46L149 35Z',
 'M178 120L184 121L192 124L205 124L210 131L218 131L224 136L226 142L236 144L241 148L243 154L248 154L253 158L257 175Q296 205 328 196Q368 187 376 229L385 233L397 244L400 276L375 289L326 300L244 302L199 297L151 287L141 286L139 297L104 296L105 283L92 283L90 297L60 297L21 286L27 240L43 222L41 190L48 165L59 139L68 138L107 157L132 159L146 155L161 147L165 134L169 134Z',
 'M265 89L280 92L282 99Q352 109 373 161Q395 216 382 277L307 256Q254 301 195 327Q170 339 134 312Q96 282 51 308Q31 315 35 294L44 282L117 229Q127 117 228 96L259 95Z'
]
const outfits=[
 {name:'Shadow',title:'Графит и деним',copy:'Объёмное худи и широкие джинсы задают силуэт. Серебристые кроссовки и выцветшая кепка подхватывают оттенки денима.',
  ids:[0,3,2,8],layers:[[3,72,46,72,9],[0,31,45,60,-9],[2,66,83,60,-7],[8,21,83,35,9]]},
 {name:'Air Shell',title:'Лёгкие слои',copy:'Оставь молочную ветровку расстёгнутой поверх чёрной футболки. К объёмным карго добавь кроссовки на рельефной подошве.',
  ids:[1,4,6,2],layers:[[6,76,47,72,10],[4,45,38,49,8],[1,27,53,54,-11],[2,62,83,62,-6]]},
 {name:'Knit',title:'Бордо и ледяной голубой',copy:'Выцветший деним оттеняет насыщенный цвет свитера. Гладкая кожа дерби контрастирует с рельефной вязкой.',
  ids:[5,3,7],layers:[[3,73,45,73,9],[5,32,45,64,-9],[7,49,82,64,6]]}
]
let lookIndex=0
const selectedFits=outfits.map(({ids})=>new Map(ids.map(id=>[id,goods[id].sizes.length===1?goods[id].sizes[0]:''])))
const lookTabs=$('#looks')
lookTabs.innerHTML=outfits.map((look,i)=>btn('look',look.name,'lookTab',i)).join('')
$('#lookbook').insertAdjacentHTML('beforeend',`<svg width="0" height="0" class="cuts" aria-hidden="true"><defs>${outlines.map((path,id)=>`<clipPath id="cut${id}" clipPathUnits="objectBoundingBox"><path transform="scale(${1/418})" d="${path}"/></clipPath>`).join('')}</defs></svg>`)
function renderLook(index){
 lookIndex=index
 const look=outfits[index],sizes=selectedFits[index]
 lookTabs.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
 const items=look.ids.map(id=>goods[id])
 const total=items.reduce((s,g)=>s+g.price,0)
 const layers=look.layers.map(([id,x,y,w,angle])=>`<span class="piece" style="left:${x}%;top:${y}%;width:${w}%;--tilt:${angle}deg;--cut:url(#cut${id})">${pic(id)}</span>`).join('')
 const list=items.map(g=>{
  const selected=sizes.get(g.id)
  const control=g.sizes.length===1?`<span class="singleSize">Единый · ${selected}</span>`:
   `<label class="pickFit"><select aria-label="Размер · ${g.name}" data-fit="${g.id}" required>
    <option value="">Размер</option>${g.sizes.map(s=>`<option ${s===selected?'selected':''}>${s}</option>`).join('')}</select>${icon('down')}</label>`
  return `<li>${btn('product',pic(g.id)+`<span>${g.name}<small>${g.color} · <span class="price">${money(g.price)}</span></small></span>`,'lookItem',g.id)}${control}</li>`
 }).join('')
 $('#outfit').innerHTML=`<div class="spread spread${index}">
 <div class="collage" aria-hidden="true"><span class="scriptName" translate="no">${look.name}</span>${threadStar}${layers}</div>
 <div class="lookDetails">
 <div class="issue">DROP 01 <span>Образ ${index+1} из ${outfits.length}</span></div>
 <h2 aria-live="polite">${look.title}</h2><p>${look.copy}</p>
 <div class="row choices"><b>Выбери размеры</b>${btn('sizes','Таблица размеров','link')}</div>
 <ul class="lookList">${list}</ul>
 <div class="row lookSum"><span>Комплект · ${items.length} ${unit(items.length)}</span><strong class="price">${money(total)}</strong></div>
 <div id="fitAlert" role="alert"></div>
 ${btn('addLook','Добавить комплект в корзину','primary')}
 <div class="lookOffer">В демоверсии <b>DROP20</b> даёт скидку 20% на товары. <br>Заказы и оплата отключены.</div>
 </div></div>
 <div class="row moreLooks">${btn('all','Весь каталог','link')}${btn('nextLook','Следующий образ · '+outfits[(index+1)%outfits.length].name,'link')}</div>`
}
function pickLook(i){
 saveState({look:i})
 renderLook(i)
}
function addLook(){
 const items=outfits[lookIndex].ids.map(id=>({id,size:selectedFits[lookIndex].get(id),n:1}))
 const alert=$('#fitAlert')
 const missing=items.filter(r=>!goods[r.id].sizes.includes(r.size))
 if(missing.length){
  alert.textContent='Выбери размер для каждой вещи в комплекте.'
  missing.forEach(r=>$(`[data-fit="${r.id}"]`).setAttribute('aria-invalid','true'))
  $(`[data-fit="${missing[0].id}"]`).focus()
  return
 }
 const rows=items.map(({id,size})=>cart.find(r=>r.id===id&&r.size===size))
 const limit=rows.find(r=>r?.n>=99)
 if(limit){
  alert.textContent=`${goods[limit.id].name} · ${limit.size} — в корзине уже 99 штук. Комплект не добавлен.`
  return
 }
 rows.forEach((r,i)=>{if(r)r.n++;else cart.push(items[i])})
 openPanel('cart')
}

const heart=g=>`<button class="fav" data-a="fav" data-id="${g.id}" aria-label="В избранное · ${g.name}">${icon('heart')}</button>`
function render(){
 const fresh=page==='new'
 const list=goods.filter(g=>(!category||g.cat===category)&&(!fresh||g.id<3)&&(!fit.value||g.sizes.includes(fit.value)))
 const order=sort.value
 if(+order)list.sort((a,b)=>(a.price-b.price)*order)
 if(order==='new')list.sort((a,b)=>a.id-b.id)
 $('.sort span').textContent=order?sort.selectedOptions[0].text:'Сортировка'
 $('.fit span').textContent=fit.value?'Размер '+fit.value:'Размер'
 $('.fit').classList.toggle('chosen',!!fit.value)
 $('.sort').classList.toggle('chosen',!!order)
 $('#tabs').innerHTML=cats.slice(0,4).map((c,i)=>btn('filter',c,i===category?'on':'',i)).join('')+(fresh?btn('fresh','Новинки '+icon('close'),'on'):'')
 document.querySelectorAll('#tabs [data-a=filter]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.id===category))
 $('#total').textContent=String(list.length).padStart(2,'0')
 $('#catalogStatus').textContent='Найдено товаров '+list.length
 $('#list').innerHTML=list.map(g=>`<article>
  ${btn('product',pic(g.id)+'<span class="productLine"><strong>'+g.name+'</strong><span class="price">'+money(g.price)+'</span></span><small>'+g.color+'</small>','card',g.id)}
  ${g.id<3?'<span class="tag">Новинка</span>':''}
  ${heart(g)}
 </article>`).join('')||`<div class="noMatches"><h3>Ничего не найдено</h3><p>Попробуйте другой размер или категорию.</p>${btn('reset','Сбросить фильтры','link')}</div>`
 sync()
}
function show(key,title,html,d=panel){
 const same=d.open&&d.dataset.view===key
 const prevScroll=same?d.scrollTop:0
 if(d===panel){
  if(key!=='cart')removed=null
  view=key
 }
 d.dataset.view=key
 const back=d===panel&&depth()>1?btn('back','Назад','back'):''
 d.innerHTML=`<div class="row head">${back}<h2 ${d===panel?'id="heading"':''} tabindex="-1">${title}</h2>${close}</div>${html}<span class="sr" role="status" id="${d.id}Notice"></span>`
 if(key==='about')d.append($('footer .telegramLinks').cloneNode(true))
 if(['product','sizes','delivery','checkout'].includes(key)){
  const support=$('footer .tgBot').cloneNode(true)
  support.querySelector('span').textContent=key==='product'||key==='sizes'?'Помощь с размером в Telegram':'Задать вопрос боту в Telegram'
  ;(d.querySelector('.productInfo')||d).append(support)
 }
 if(!d.open)d.showModal()
 if(!same)d.querySelector('h2').focus({preventScroll:true})
 d.scrollTop=prevScroll
 if(key==='product')markSize()
}
function menu(){
 const entries=cats.slice(1,4).map((name,i)=>btn('section',name,'',i+1)).join('')
 show('menu','Меню',`<nav class="sections" aria-label="Меню магазина">
 ${btn('lookbook','Lookbook')}${btn('catalog','Весь каталог')}${btn('new','Новинки')}${entries}
 </nav><div class="help">${btn('about','О бренде')}${btn('sizes','Таблица размеров')}${btn('delivery','Доставка и возврат')}</div>
 <p class="demoNote">Демоверсия магазина. Заказы и оплата отключены.</p>`)
}
function markSize(){
 document.querySelectorAll('.options button').forEach(b=>{
  const selected=b.dataset.id===size
  b.classList.toggle('on',selected)
  b.setAttribute('aria-pressed',selected)
 })
}
function sizes(cat){
 const blocks=measures.map(([head,...rows],i)=>cat&&cat!==i+1?'':`<table>
 <caption>${cats[i+1]}</caption><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead>
 <tbody>${rows.map(([s,...cells])=>`<tr ${cat&&size===s?'class="mySize"':''}><th scope="row">${s}</th><td>${cells.join('</td><td>')}</td></tr>`).join('')}</tbody></table>`).join('')
 show('sizes','Таблица размеров',blocks+'<p>Измерьте обхваты по телу, длину стопы — от пятки до большого пальца. Если вы между размерами, выбирайте больший. Мерки для демоверсии ориентировочные.</p>',guide)
}
const closeups=['Молния','Кант и швы','Сетка и шнуровка','Карман и заклёпки','Горловина','Вязка и манжета','Клапан кармана','Кожа и шнуровка','Строчка козырька']
function productGallery(i){
 const names=['Основной вид','Вид сзади',closeups[i]]
 const shots=['front','back','macro'].map(view=>pic(i,'big '+view))
 return `<section class="productGallery" aria-label="Фотографии товара">
  <button class="detail" data-a="zoom" aria-pressed="false">${shots[0]}<span class="zoomLabel">Рассмотреть логотип</span></button>
  <div class="thumbnails">${shots.map((shot,n)=>`<button data-a="shot" data-id="${n}" aria-pressed="${n===0}" aria-label="${names[n]}">${shot}</button>`).join('')}
  <span aria-live="polite">1 / 3</span></div></section>`
}
function selectPhoto(n){
 const thumbs=[...panel.querySelectorAll('[data-a="shot"]')]
 const selected=thumbs[n]
 const main=panel.querySelector('.detail')
 main.setAttribute('aria-pressed','false')
 main.querySelector('.photo').replaceWith(selected.firstElementChild.cloneNode(true))
 main.querySelector('.zoomLabel').textContent=n?'Увеличить':'Рассмотреть логотип'
 thumbs.forEach(t=>t.setAttribute('aria-pressed',String(t===selected)))
 panel.querySelector('.thumbnails span[aria-live]').textContent=(n+1)+' / '+thumbs.length
}
function setupPhotos(){
 const gallery=panel.querySelector('.productGallery')
 const main=gallery.querySelector('.detail')
 function step(delta){
  const index=Number(gallery.querySelector('[data-a="shot"][aria-pressed=true]').dataset.id)
  selectPhoto((index+delta+3)%3)
 }
 gallery.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  step(e.key==='ArrowRight'?1:-1)
  if(e.target!==main)gallery.querySelector('[data-a="shot"][aria-pressed=true]').focus({preventScroll:true})
 })
 let start
 main.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 main.addEventListener('touchcancel',()=>{start=null})
 main.addEventListener('touchend',e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
  start=null
  if(Math.abs(dx)<38||Math.abs(dx)<Math.abs(dy)*1.3)return
  if(e.cancelable)e.preventDefault()
  step(dx<0?1:-1)
 },{passive:false})
}
function product(i){
 current=i
 const g=goods[i]
 size=g.sizes.length===1?'OS':g.sizes.includes(history.state?.selected)?history.state.selected:page==='lookbook'&&selectedFits[lookIndex].get(i)?selectedFits[lookIndex].get(i):g.sizes.includes(fit.value)?fit.value:''
 const detail='<div class="viewer">'+productGallery(i)+'</div>'
 show('product',g.name,`<div class="productLayout">${detail}
 <div class="productInfo">
 <div class="row"><strong class="itemPrice">${money(g.price)}</strong>${btn('fav',icon('heart')+' Избранное','saveItem',i)}</div>
 <small>${g.color} · DM-0${i+1}</small><p>${g.desc}</p>
 <div class="row"><b id="sizeLabel">Размер</b>${btn('guide','Таблица размеров','link')}</div>
 <div class="options" role="group" aria-labelledby="sizeLabel">${g.sizes.map(s=>btn('size',s,'',s)).join('')}</div>
 <div role="alert"></div>
 <div class="addBar">${btn('add','Добавить в корзину','primary')}<small>Демоверсия без заказов и оплаты</small></div>
 ${btn('delivery','Доставка и возврат','link')}</div></div>`)
 setupPhotos()
 sync()
}
const mini=g=>`<div class="row mini result">${btn('product',pic(g.id)+`<span>${g.name}<small>${g.color}</small><span class="price">${money(g.price)}</span></span>`,'',g.id)}${heart(g)}</div>`
function favorites(){
 show('favorites','Избранное',fav.length?fav.map(x=>mini(goods[x])).join('')+btn('all','Смотреть коллекцию','primary'):
 '<p>Нажмите на сердце рядом с товаром, чтобы сохранить его здесь.</p>'+btn('all','В каталог','primary'))
 sync()
}



// All discounts are calculated once in kopecks, before adding delivery.
const promoCode='DROP20'
let promo=false
try{promo=cart.length>0&&localStorage.getItem('dm27promo')===promoCode}catch{}
function setPromo(on){
 promo=on
 try{
  if(on)localStorage.setItem('dm27promo',promoCode)
  else localStorage.removeItem('dm27promo')
 }catch{}
}
function totals(amount,active,delivery=0){
 const merchandise=Math.round(amount*100)
 const discount=active?Math.round(merchandise*20/100):0
 return {discount:discount/100,total:(merchandise-discount+Math.round(delivery*100))/100}
}
const promoBox=()=>`<div class="promo">${promo?
 `<div class="row"><strong>${promoCode} применён · −20%</strong>${btn('removeCode','Удалить код','link')}</div>
 <small>Скидка действует только на товары в демоверсии.</small>`:
 `<label for="promoInput">Промокод</label><div class="row">
 <input id="promoInput" type="text" placeholder="Введи код" maxlength="32" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-describedby="promoHint promoError">
 ${btn('applyCode','Применить')}</div>
 <div id="promoError" role="alert"></div>
 <small id="promoHint">Демо · ${promoCode} даёт скидку 20% на товары без учёта доставки.</small>`}</div>`
function toggleCode(on){
 if(on&&$('#promoInput').value.trim().toUpperCase()!==promoCode){
  const input=$('#promoInput')
  $('#promoError').textContent=input.value.trim()?'Промокод не подходит. Проверь написание.':'Введи промокод.'
  input.setAttribute('aria-invalid','true')
  input.focus()
  input.select()
  return
 }
 setPromo(on)
 $('#panel .promo').outerHTML=promoBox()
 $('#amount').innerHTML=bill(view==='checkout')
 $('#panelNotice').textContent=on?'Промокод DROP20 применён. Скидка 20% на товары.':'Промокод удалён.'
 $(on?'[data-a=removeCode]':'#promoInput').focus({preventScroll:true})
}
panel.addEventListener('keydown',e=>{
 if(e.target.id==='promoInput'&&e.key==='Enter'&&!e.isComposing){
  e.preventDefault()
  toggleCode(true)
 }
})
panel.addEventListener('input',e=>{
 if(e.target.id==='promoInput'){
  e.target.removeAttribute('aria-invalid')
  $('#promoError').textContent=''
 }
})

const unit=n=>n%100>=11&&n%100<=14?'товаров':({1:'товар',2:'товара',3:'товара',4:'товара'})[n%10]||'товаров'
const subtotal=()=>`<div class="row"><span>${amount()} ${unit(amount())}</span><span>${money(sum())}</span></div>`
const summary=()=>cart.map(({id,size,n})=>`<div class="row summaryLine"><span>${goods[id].name}<small>${size} · ${n} шт.</small></span><span class="price">${money(goods[id].price*n)}</span></div>`).join('')
let pickup=false
function bag(focus,message=''){
 if(!cart.length&&promo)setPromo(false)
 const undo=removed?`<div class="restore"><span role="status">Из корзины удалено<br><strong>${goods[removed.row.id].name} · ${removed.row.size}</strong></span>${btn('undo','Вернуть','link')}</div>`:''
 const lines=cart.map(({id,size,n},i)=>{
  const g=goods[id]
  const sizeControl=g.sizes.length===1?size:`<label class="changeSize">${size}${icon('down')}<select data-line="${i}" aria-label="Размер · ${g.name}">${g.sizes.map(s=>`<option ${s===size?'selected':''}>${s}</option>`).join('')}</select></label>`
  return `<div class="mini bagLine">
  <button data-a="product" class="bagPhoto" data-id="${id}" aria-label="Открыть ${g.name}">${pic(id)}</button>
  <div class="row lineTitle">${btn('product',g.name,'',id)}<span class="price">${money(g.price*n)}</span></div>
  <div class="variant">${g.color} · ${sizeControl}</div>
  <div class="row actions">
   <div class="qty" role="group" aria-label="${g.name}, размер ${size}">
    <button data-a="minus" data-id="${i}" aria-label="Уменьшить количество">−</button>
    <span>${n}</span>
    <button data-a="plus" data-id="${i}" aria-label="Увеличить количество" ${n>=99?'disabled':''}>+</button>
   </div>
   <button class="link" data-a="delete" data-id="${i}" aria-label="Удалить ${g.name}, размер ${size}">Удалить</button>
  </div></div>`
 }).join('')
 show('cart','Корзина',undo+'<div role="alert" id="sizeLimit"></div>'+(cart.length?lines+`<div class="totals">
 ${promoBox()}
 <div id="amount" aria-live="polite">${bill(false)}</div>
 <small>Без учёта доставки</small>
 <p class="demoNote">Демоверсия. Заказ и оплата отключены.</p>
 ${btn('checkout','Перейти к демо-оформлению','primary')}</div>
 ${page==='lookbook'?btn('close','Вернуться к образу','link center'):btn('continue','Продолжить выбор','link center')}`:'<p>Корзина пуста. Выберите вещь и размер в каталоге.</p>'+btn('all','Перейти в каталог','primary')))
 sync()
 if(focus)panel.querySelector(focus)?.focus()
 $('#panelNotice').textContent=message
}
function changeSize(select){
 const i=+select.dataset.line,row=cart[i]
 const other=cart.find(r=>r.id===row.id&&r.size===select.value)
 if(other===row)return
 if(other&&other.n+row.n>99){
  select.value=row.size
  $('#sizeLimit').textContent='В корзине может быть до 99 штук одного размера.'
  return
 }
 removed=null
 if(other){other.n+=row.n;cart.splice(i,1)}
 else row.size=select.value
 bag(`[data-line="${cart.indexOf(other||row)}"]`,other?'Позиции одного размера объединены':'Размер изменён')
}

function bill(withDelivery=true){
 const {discount,total}=totals(sum(),promo,withDelivery&&!pickup?490:0)
 return `<div class="bill">${subtotal()}
 ${promo?`<div class="row saving"><span>Скидка ${promoCode} · 20%</span><span class="price">−${money(discount)}</span></div>`:''}
 ${withDelivery?`<div class="row"><span>${pickup?'Самовывоз':'Курьером'}</span><span>${pickup?'Бесплатно':money(490)}</span></div>`:''}
 <h3 class="row">Итого <span class="price">${money(total)}</span></h3></div>`
}
function checkout(){
 if(!cart.length)return bag()
 show('checkout','Демо-оформление',`<p class="demoNote">Это пример покупки. Заказ не отправляется, деньги не списываются.</p>
 <fieldset><legend>Получение</legend>
 <label><input type="radio" name="delivery" value="courier" ${pickup?'':'checked'}>Курьером<span>${money(490)}</span></label>
 <label><input type="radio" name="delivery" value="pickup" ${pickup?'checked':''}>Самовывоз<span>Бесплатно</span></label></fieldset>
 <details class="recipient"><summary>Тестовые данные</summary>
 <p>Алексей Примеров<br>+7 000 000-00-00<br>demo@example.com</p></details>
 <p id="address"></p><h3>Состав корзины</h3>${summary()}${promoBox()}
 <div id="amount" aria-live="polite"></div>
 ${btn('finish','Завершить демо без оплаты','primary')}
 ${btn('cart','Вернуться в корзину','link center')}`)
 function update(){
  $('#address').textContent=pickup?'Условный шоурум · Москва, ул. Примерная, 1':'Тестовый адрес · Москва, ул. Примерная, 10, кв. 5'
  $('#amount').innerHTML=bill()
 }
 $('#panel fieldset').onchange=e=>{pickup=e.target.value==='pickup';update()}
 update()
}
function receipt(){
 if(!cart.length)return bag()
 show('receipt','Демо завершено',`<div class="ticket">
 <small>DM / DEMO-01 · ТЕСТОВЫЙ ЧЕК</small>
 ${summary()}${bill()}
 <div class="row"><b>Списано</b><b>0 ₽</b></div></div>
 <p>Заказ не создан. Данные не отправлялись, все вещи остались в корзине.</p>
 ${btn('all','Вернуться в каталог','primary')}${btn('cart','Открыть корзину','link center')}`)
}

const sourceList=[
 ['Acne Studios','Категории, поиск и корзина','https://www.acnestudios.com/us/en/home'],
 ['12 STOREEZ','Разделы помощи','https://12storeez.com/']
]
function sourceDetails(){
 return sourceList.map(([name,subject,url],i)=>`<details><summary>${name}</summary><p>${subject}</p>
 <code class="sourceUrl">${url}</code>${btn('copy','Скопировать адрес','link',i)}</details>`).join('')
}
async function copySource(button,i){
 try{
  await navigator.clipboard.writeText(sourceList[i][2])
  button.textContent='Адрес скопирован'
 }catch{
  const range=document.createRange()
  range.selectNodeContents(button.previousElementSibling)
  const selection=window.getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
  button.textContent='Адрес выделен. Скопируйте его вручную'
 }
}
const info={
 about:['О бренде','<h3>Одежда для своего ритма</h3><p>daniil.mode2027 — городской гардероб со свободной посадкой. В первой коллекции мы собрали девять вещей, которые легко носить слоями.</p><p>Попробуйте светлую ветровку поверх графитового худи или добавьте бордовый трикотаж к выцветшему дениму.</p>'+btn('all','Смотреть Drop 01','primary')],
 delivery:['Доставка и возврат','<p>В демоверсии можно выбрать курьера за 490 ₽ или бесплатный самовывоз из условного шоурума в Москве.</p><p>Это локальная витрина. Реальных заказов, отправок и возвратов нет. Изменить количество или убрать товар можно в корзине.</p>'+btn('cart','Корзина','primary')],
 sources:['Источники','<p>Для витрины использован шрифт Golos Text.</p><details><summary>Лицензия шрифта</summary>'+$('#license').innerHTML+'</details><h3>Ориентиры для интерфейса</h3>'+sourceDetails()+'<p>Обложка и изображения товаров созданы в ImageGen. Названия моделей, состав, цены, размеры и условия доставки придуманы для демонстрации.</p>']}


let lastQuery=''
const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[-.,/]+/g,' ').replace(/\s+/g,' ').trim()
function search(){
 show('search','Поиск',`<input type="search" autocomplete="off" maxlength="100" aria-label="Найти товар" placeholder="Название, цвет или артикул">
 <div class="row"><small id="hits" role="status"></small>${btn('clear','Очистить','link')}</div><div id="results"></div>`)
 const input=$('#panel input')
 input.value=lastQuery
 input.oninput=()=>{
  lastQuery=input.value
  const words=norm(input.value).split(' ')
  const list=goods.filter(g=>{
   const text=norm([g.name,g.color,g.desc,g.keys,cats[g.cat],'dm 0'+(g.id+1),'dm0'+(g.id+1),g.id<3?'новинки':''].join(' '))
   return words.every(w=>text.includes(w))
  })
  $('#hits').textContent='Найдено · '+list.length
  $('[data-a=clear]').hidden=!lastQuery
  $('#results').innerHTML=list.map(mini).join('')||'<p>Ничего не найдено. Попробуйте другое название или цвет.</p>'
  sync()
 }
 input.oninput()
 input.focus({preventScroll:true})
}
function toggleFavorite(i){
 const was=fav.includes(i)
 fav=was?fav.filter(x=>x!==i):[...fav,i]
 if(panel.open&&view==='favorites'){
  const pos=Array.from(panel.querySelectorAll('.fav')).indexOf(document.activeElement)
  favorites()
  const hearts=panel.querySelectorAll('.fav')
  ;(hearts[Math.max(0,Math.min(pos,hearts.length-1))]||panel.querySelector('.primary')).focus()
 }else sync()
 $(panel.open?'#panelNotice':'#notice').textContent=goods[i].name+(was?' удалено из избранного':' добавлено в избранное')
}
document.addEventListener('change',e=>{
 if(e.target.matches('[data-line]'))changeSize(e.target)
 if(e.target.matches('[data-fit]')){
  selectedFits[lookIndex].set(+e.target.dataset.fit,e.target.value)
  e.target.removeAttribute('aria-invalid')
  $('#fitAlert').textContent=''
 }
})
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]')
 if(link&&link.hash!=='#main'){
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  navigate(link.hash.slice(1))
  return
 }
 const b=e.target.closest('[data-a]')
 if(!b)return
 const a=b.dataset.a,id=b.dataset.id,i=+id
 if(a==='cart'&&['checkout','receipt'].includes(view)&&panel.open&&history.state?.parent==='cart')return history.back()
 if(Object.hasOwn(info,a)||['menu','search','favorites','cart','checkout','errors','sizes'].includes(a))return openPanel(a)
 switch(a){
 case 'shot':selectPhoto(i);break
 case 'zoom':{
 const zoomed=b.getAttribute('aria-pressed')!=='true'
 b.setAttribute('aria-pressed',String(zoomed))
 b.querySelector('.zoomLabel').textContent=zoomed?'Уменьшить':b.querySelector('.front')?'Рассмотреть логотип':'Увеличить'
 break}
 case 'lookbook':navigate('lookbook',panel.open,{look:lookIndex});break
 case 'look':pickLook(i);break
 case 'nextLook':pickLook((lookIndex+1)%outfits.length);$('#lookTitle').focus({preventScroll:true});scrollTo(0,0);break
 case 'addLook':addLook();break
 case 'applyCode':toggleCode(true);break
 case 'removeCode':toggleCode(false);break
 case 'copy':copySource(b,i);break
 case 'random':{
 const choices=atelierCodes.filter(k=>'error-'+k!==page)
 navigate('error-'+choices[Math.floor(Math.random()*choices.length)])
 break}
 case 'close':dismiss(b.closest('dialog'));break
 case 'back':history.back();break
 case 'continue':goCatalog(false);break
 case 'top':$('.logo').focus({preventScroll:true});scrollTo(0,0);break
 case 'new':goCatalog(true,'new');break
 case 'fresh':goCatalog(false,'catalog');break
 case 'section':goCatalog(true,'catalog',i);break
 case 'reset':case 'all':case 'catalog':goCatalog(true,'catalog');break
 case 'filter':category=i;refreshCatalog();$('#tabs [data-id="'+i+'"]').focus({preventScroll:true});break
 case 'product':openPanel('product-'+i);break
 case 'fav':toggleFavorite(i);break
 case 'guide':sizes(goods[current].cat);break
 case 'size':size=id;saveState({selected:size});markSize();$('#panel [role=alert]').textContent='';break
 case 'add':{
 const alert=$('#panel [role=alert]')
 if(!size){
  alert.textContent='Выберите размер'
  $('.options button').focus({preventScroll:true})
  $('.options').scrollIntoView({block:'center'})
  return
 }
 const row=cart.find(r=>r.id===current&&r.size===size)
 if(row?.n===99){
  alert.textContent='В корзине уже 99 штук этого размера'
  alert.scrollIntoView({block:'center'})
  return
 }
 if(row)row.n++;else cart.push({id:current,size,n:1})
 openPanel('cart');break}
 case 'undo':{
 if(!removed)return
 const {index,row,restorePromo}=removed
 if(restorePromo)setPromo(true)
 cart.splice(index,0,row)
 removed=null
 bag('[data-a=minus][data-id="'+index+'"]','Товар возвращён в корзину');break}
 case 'minus':case 'plus':case 'delete':{
 const r=cart[i]
 if(a==='delete'||a==='minus'&&r.n===1){
  removed={index:i,restorePromo:cart.length===1&&promo,row:cart.splice(i,1)[0]}
  bag('[data-a=undo]')
 }else{
  r.n=Math.min(99,r.n+(a==='plus'?1:-1))
  bag('[data-a='+(r.n===99?'minus':a)+'][data-id="'+i+'"]',`${r.n} шт., итого ${money(totals(sum(),promo).total)}`)
 }
 break}
 case 'clear':lastQuery='';$('#panel input').value='';$('#panel input').oninput();$('#panel input').focus();break
 case 'finish':navigate(page+'/receipt',true,{...history.state,completed:true});break
 }
})
for(const d of [panel,guide]){
 d.onclick=e=>{if(e.target===d){
  const box=d.getBoundingClientRect()
  if(e.clientX<box.left||e.clientX>box.right)dismiss(d)
 }}
 d.oncancel=e=>{e.preventDefault();dismiss(d)}
}

const errors={400:'Некорректный запрос',401:'Требуется авторизация',403:'Доступ закрыт',404:'Страница не найдена',405:'Метод не поддерживается',410:'Страница удалена',429:'Слишком много запросов',500:'Ошибка сервера',502:'Неверный ответ сервера',503:'Сервис временно недоступен',504:'Время ожидания истекло'}

// One document, with fragments such as #catalog/product-0 and #error-404.
let page=''
const defaultRoute=document.body.dataset.error?'error-'+document.body.dataset.error:
 document.body.dataset.start==='errors'?'home/errors':'home'

const depth=()=>history.state?.layers||0
const filters=()=>({category,fit:fit.value,sort:sort.value})
function saveState(patch){
 try{history.replaceState({...history.state,...patch},'')}catch{}
}
function refreshCatalog(){
 saveState({filters:filters()})
 render()
}
function navigate(route,replace=false,state={}){
 const fragment='#'+route
 if(location.hash!==fragment||replace){
  try{history[replace?'replaceState':'pushState'](state,'',fragment)}
  catch{location.hash=fragment;return}
 }
 routePage(route)
}
function goCatalog(reset,target=page==='new'?'new':'catalog',cat=0){
 if(reset){category=cat;fit.value='';sort.value=''}
 const replace=panel.open||location.hash==='#'+target
 if(guide.open)guide.close()
 if(panel.open)panel.close()
 navigate(target,replace,{filters:filters()})
}
function openPanel(key){
 const parent=panel.open?view:null
 if(parent&&['search','favorites','cart','product'].includes(parent)){
  const b=document.activeElement
  saveState({scroll:panel.scrollTop,focus:b?.dataset.a,focusId:b?.dataset.id})
 }
 navigate(page+'/'+key,false,{parent,layers:depth()+1,filters:filters(),look:lookIndex})
}
function dismiss(d){
 if(d===guide&&panel.open){guide.close();return}
 if(window===window.top&&depth()&&depth()<history.length){history.go(-depth());return}
 navigate(page,true,{filters:filters(),look:lookIndex})
}
function routePage(route){
 const [base,key]=route.split('/')
 const k=base.match(/^error-(\d+)$/)?.[1]
 const next=Object.hasOwn(errors,k)||['home','catalog','new','lookbook'].includes(base)?base:'error-404'
 const changed=next!==page
 const returning=panel.open||guide.open
 if(guide.open)guide.close()
 if(panel.open&&(!key||changed||key==='sizes'))panel.close()
 page=next
 const error=page.startsWith('error-'),book=page==='lookbook'
 if(changed){
  $('#storefront').hidden=error||book
  $('#lookbook').hidden=!book
  $('header [data-a=lookbook]').toggleAttribute('aria-current',book)
  if(book)$('header [data-a=lookbook]').setAttribute('aria-current','page')
  $('#atelierPage').hidden=!error
  if(error)errorPage(page.slice(6))
  else{
   document.title=book?'Lookbook · Drop 01 — daniil.mode2027':'daniil.mode2027 — Drop 01'
   $('#atelierPage').replaceChildren()
  }
 }
 if(book&&(changed||(!returning&&!key))){
  renderLook(history.state?.look??lookIndex)
  sync()
  if(!key)$('#lookTitle').focus({preventScroll:true})
 }
 if(!book&&!error&&(changed||(!returning&&!key))){
  const f=history.state?.filters
  category=f?.category||0
  fit.value=f?.fit||''
  sort.value=f?.sort||''
  render()
 }
 if(changed||(!returning&&!key)){
  if(page==='catalog'||page==='new'){
   $('#catalog').focus({preventScroll:true})
   $('#catalog').scrollIntoView()
  }else scrollTo(0,0)
 }
 if(!key)return
 if(Object.hasOwn(info,key))show(key,...info[key])
 else if(/^product-[0-8]$/.test(key))product(Number(key.slice(8)))
 else switch(key){
 case 'menu':menu();break
 case 'cart':removed=null;bag();break
 case 'checkout':checkout();break
 case 'receipt':if(history.state?.completed)receipt();else bag();break
 case 'search':search();break
 case 'sizes':sizes();break
 case 'errors':archive();break
 case 'favorites':favorites();break
 default:if(panel.open)panel.close()
 }
 if(panel.open&&history.state?.focus){
  const {focus,focusId,scroll}=history.state
  const b=Array.from(panel.querySelectorAll('[data-a]')).find(el=>el.dataset.a===focus&&el.dataset.id===focusId)
  b?.focus({preventScroll:true})
  panel.scrollTop=scroll||0
 }
}
function restorePage(){
 if(location.hash==='#main'){
  if(!page)routePage(defaultRoute)
  return
 }
 routePage(location.hash.slice(1)||defaultRoute)
}
window.addEventListener('hashchange',restorePage)
sort.onchange=fit.onchange=refreshCatalog
restorePage()
