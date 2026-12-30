
(()=>{
 const {L,read,save,esc,modal,on}=DemoKit;
 const cards=[...document.querySelectorAll('.car-card')];
 const specs=[['2024','Coupe','Petrol','Los Angeles, CA'],['2023','Coupe','Petrol','New York, NY'],['2022','SUV','Petrol','Miami, FL'],['2024','Saloon','Electric','New York, NY'],['2021','Coupe','Petrol','Los Angeles, CA']];
 cards.forEach((c,i)=>{[c.dataset.year,c.dataset.body,c.dataset.fuel,c.dataset.location]=specs[i]||[]});
 const make=document.querySelector('#make'),price=document.querySelector('#price'),year=document.querySelector('#year'),body=document.querySelector('#bodyType'),fuel=document.querySelector('#fuel'),location=document.querySelectorAll('.search-panel select')[2];
 function filter(scroll=true){
  let count=0;for(const c of cards){const y=year.value, min=y?parseInt(y):0;
   const bodyValue=body.selectedIndex?['','Coupe','SUV','Saloon'][body.selectedIndex]:'';
   const fuelValue=fuel.selectedIndex?['','Petrol','Electric','Hybrid'][fuel.selectedIndex]:'';
   const loc=location.selectedIndex?['','New York, NY','Los Angeles, CA','Miami, FL'][location.selectedIndex]:'';
   const priceKey=['','low','mid','high'][price.selectedIndex];
   const ok=(!make.value||c.dataset.make===make.value)&&(!priceKey||c.dataset.price===priceKey)&&(!min||Number(c.dataset.year)>=min)&&(!bodyValue||c.dataset.body===bodyValue)&&(!fuelValue||c.dataset.fuel===fuelValue)&&(!loc||c.dataset.location===loc);
   c.hidden=!ok;if(ok)count++;
  }
  document.querySelector('#emptyState').hidden=count>0;
  if(scroll)document.querySelector('#inventory').scrollIntoView({behavior:'smooth'});
 }
 [make,price,year,body,fuel,location].forEach(x=>x.addEventListener('change',()=>filter(false)));
 on('#searchButton',(e)=>{e.preventDefault();e.stopImmediatePropagation();filter()});
 cards.forEach((c,i)=>{const b=document.createElement('button');b.className='demo-action';b.textContent=L('Vehicle details','Подробнее');c.querySelector('.card-body').append(b);b.onclick=()=>{
  const name=c.querySelector('h3').textContent, image=c.querySelector('img').src, cost=c.querySelector('.card-title strong').textContent;
  const d=modal(name,'<img class="demo-detail-image" src="'+esc(image)+'" alt=""><p>'+esc(cost)+' · '+esc(specs[i].join(' · '))+'</p><button data-inquire>'+L('Save enquiry','Сохранить запрос')+'</button><p class="demo-note">'+L('Enquiries are stored on this device for the demo.','Запросы сохраняются на этом устройстве в демо.')+'</p>');
  d.querySelector('[data-inquire]').onclick=()=>{save('velocity-enquiries',[...read('velocity-enquiries',[]),{name,date:new Date().toISOString()}]);d.close()};
 };});
 on('.tab[data-mode="sell"], a[href="#sell"]',(e)=>{e.preventDefault();e.stopImmediatePropagation();
  const d=modal(L('Vehicle valuation','Оценка автомобиля'),'<form><label>'+L('Model','Модель')+'<input name="model" required></label><label>'+L('Year','Год')+'<input name="year" type="number" min="1980" max="'+new Date().getFullYear()+'" required></label><label>'+L('Mileage (mi)','Пробег (мили)')+'<input name="miles" type="number" min="0" max="500000" required></label><button>'+L('Estimate','Оценить')+'</button><output></output></form>');
  d.querySelector('form').onsubmit=ev=>{ev.preventDefault();const f=new FormData(ev.target),age=new Date().getFullYear()-Number(f.get('year')),estimate=Math.max(2500,Math.round((65000-age*2300-Number(f.get('miles'))*.12)/100)*100);d.querySelector('output').textContent=L('Illustrative estimate: ','Примерная оценка: ')+'$'+estimate.toLocaleString();};
 });
 on('#newsletterForm button',(e)=>{e.preventDefault();e.stopImmediatePropagation();const input=document.querySelector('#newsletterForm input');if(!input.reportValidity())return;save('velocity-newsletter',input.value);document.querySelector('#formMessage').textContent=L('Email saved locally for this demo.','Email сохранён локально для демонстрации.');});
 const locField=document.querySelectorAll('.search-panel select')[2];
 if(![...make.options].some(o=>o.value==='Lexus'))make.add(new Option('Lexus','Lexus'));
 on('#resetButton',e=>{e.stopImmediatePropagation();[make,price,year,body,fuel,locField].forEach(x=>x.selectedIndex=0);cards.forEach(c=>c.hidden=false);document.querySelector('#emptyState').hidden=true});
 on('.brands button',(e,b)=>{e.stopImmediatePropagation();const opt=[...make.options].find(o=>o.text.toLowerCase()===b.textContent.trim().toLowerCase());if(opt){make.value=opt.value;filter()}});
 on('#accountButton',e=>{e.stopImmediatePropagation();modal(L('Demo account','Демо-профиль'),'<p>James Doe</p><p>'+L('Local marketplace profile.','Локальный профиль каталога.')+'</p>')});
 on('#notificationsButton',e=>{e.stopImmediatePropagation();modal(L('Notifications','Уведомления'),'<p>'+L('No new notifications.','Новых уведомлений нет.')+'</p>')});
 document.querySelector('#newsletterForm').addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();const input=e.target.querySelector('input');save('velocity-newsletter',input.value);document.querySelector('#formMessage').textContent=L('Email saved locally for this demo.','Email сохранён локально для демонстрации.');},true);

})();
