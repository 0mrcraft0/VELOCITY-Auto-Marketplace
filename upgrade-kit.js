
window.UpgradeKit=(()=>{
 const {L,read,save,esc,modal,download}=DemoKit;
 function intercept(selector,fn){window.addEventListener('click',e=>{const b=e.target.closest(selector);if(!b)return;e.preventDefault();e.stopImmediatePropagation();fn(b,e)},true)}
 function button(label,fn,extra=''){const b=document.createElement('button');b.type='button';b.className='demo-action '+extra;b.textContent=label;b.onclick=fn;return b}
 function status(text){let s=document.querySelector('#upgrade-status');if(!s){s=document.createElement('div');s.id='upgrade-status';s.className='upgrade-status';s.setAttribute('role','status');document.body.append(s)}s.textContent=text;clearTimeout(s.timer);s.classList.add('visible');s.timer=setTimeout(()=>s.classList.remove('visible'),3000)}
 function observe(fn){fn();const o=new MutationObserver(fn);o.observe(document.querySelector('#app')||document.body,{childList:true,subtree:true});return o}
 function listDialog(title,items,render){const d=modal(title,'<div class="upgrade-list"></div>');const box=d.querySelector('.upgrade-list');items.forEach((item,i)=>{const row=render(item,i,d);if(row)box.append(row)});return d}
 return {L,read,save,esc,modal,download,intercept,button,status,observe,listDialog};
})();
