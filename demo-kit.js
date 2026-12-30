
window.DemoKit=(()=>{
 const pairs=new Map();
 const L=(en,ru)=>{pairs.set(en,ru);return document.documentElement.lang==='ru'?ru:en};
 document.addEventListener('click',e=>{const button=e.target.closest('[data-language]');if(!button)return;queueMicrotask(()=>{
  const ru=document.documentElement.lang==='ru',pairsList=[...pairs];
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;
  while(node=walker.nextNode()){if(!node.parentElement||node.parentElement.closest('script,style,textarea,code,pre,.chat-bubble,[data-no-translate]'))continue;
   for(const [en,russian] of pairsList){const from=ru?en:russian,to=ru?russian:en;if(node.data===from){node.data=to;break}if(from.endsWith(': ')&&node.data.startsWith(from)){node.data=to+node.data.slice(from.length);break}}
  }
 });});

 const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
 const save=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function download(name,data,type='text/plain'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
 function modal(title,html){let d=document.querySelector('#demo-dialog');if(!d){d=document.createElement('dialog');d.id='demo-dialog';d.className='demo-dialog';document.body.append(d)}if(d.open)d.close();d.innerHTML='<div class="demo-dialog-head"><h2>'+esc(title)+'</h2><button type="button" data-close aria-label="'+L('Close','Закрыть')+'">×</button></div><div class="demo-dialog-body">'+html+'</div>';d.querySelector('[data-close]').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};d.showModal();return d}
 function on(selector,fn){document.addEventListener('click',e=>{const el=e.target.closest(selector);if(el)fn(e,el)},true)}
 return {L,read,save,esc,download,modal,on};
})();
