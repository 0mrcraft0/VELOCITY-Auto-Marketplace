
window.UpgradeKit=(()=>{
 const {L,read,save,esc,modal,download}=DemoKit;
 function intercept(selector,fn){window.addEventListener('click',e=>{const b=e.target.closest(selector);if(!b)return;e.preventDefault();e.stopImmediatePropagation();fn(b,e)},true)}
 function button(label,fn,extra=''){const b=document.createElement('button');b.type='button';b.className='demo-action '+extra;b.textContent=label;b.onclick=fn;return b}
 function status(text){let s=document.querySelector('#upgrade-status');if(!s){s=document.createElement('div');s.id='upgrade-status';s.className='upgrade-status';s.setAttribute('role','status');document.body.append(s)}s.textContent=text;clearTimeout(s.timer);s.classList.add('visible');s.timer=setTimeout(()=>s.classList.remove('visible'),3000)}
 function observe(fn){fn();const o=new MutationObserver(fn);o.observe(document.querySelector('#app')||document.body,{childList:true,subtree:true});return o}
 function listDialog(title,items,render){const d=modal(title,'<div class="upgrade-list"></div>');const box=d.querySelector('.upgrade-list');items.forEach((item,i)=>{const row=render(item,i,d);if(row)box.append(row)});return d}
 return {L,read,save,esc,modal,download,intercept,button,status,observe,listDialog};
})();

(()=>{const paths={search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',bell:'M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3z M10 21h4',menu:'M3 6h18M3 12h18M3 18h18',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 6v6l4 2',close:'M6 6l12 12M18 6L6 18',plus:'M5 12h14M12 5v14',home:'M3 10l9-7 9 7v11H3z M9 21v-8h6v8',chart:'M3 20V4 M3 20h18 M6 15l5-6 4 3 6-8',wallet:'M3 6h18v14H3z M3 6l14-4v4 M21 11h-7v4h7',list:'M4 5h16M4 12h16M4 19h16',shield:'M12 2l9 4v6q0 6-9 10-9-4-9-10V6z M8 12l3 3 5-6'};
const icons={'[data-search-trigger],.search-icon':'search','#notificationsButton,.notification':'bell','.menu-button':'menu','[data-food-panel=orders]':'clock','[data-close],.close-button':'close','.add-dish':'plus'};
function paint(el,k){if(el.querySelector('.ui-glyph'))return;for(const node of [...el.childNodes])if(node.nodeType===3)node.remove();el.insertAdjacentHTML('afterbegin','<svg class="ui-glyph" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>')}
function render(){for(const [sel,k] of Object.entries(icons))document.querySelectorAll(sel).forEach(el=>paint(el,k));document.querySelectorAll('.nav-item .nav-icon').forEach((el,i)=>paint(el,['home','chart','wallet','list','shield'][i]))}render();new MutationObserver(rs=>{if(rs.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&n.tagName!=='svg')))render()}).observe(document.body,{subtree:true,childList:true})})();
