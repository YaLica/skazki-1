'use strict';
const byId=id=>document.getElementById(id);
const pages=[...document.querySelectorAll('main>.page')];
const count=32;
let num=1;
function frameName(n){return String(n).padStart(2,'0')+'.jpg';}
function draw(n){
 if(n<1||n>count)return;
 num=n;
 const img=byId('retellImage');
 if(img.getAttribute('src')!==frameName(n))img.src=frameName(n);
 img.alt='Картинка '+n+' из '+count;
 byId('retellCount').textContent=n+' / '+count;
 byId('retellPrev').disabled=n===1;
 byId('retellNext').disabled=n===count;
}
byId('retellPrev').addEventListener('click',()=>draw(num-1));
byId('retellNext').addEventListener('click',()=>draw(num+1));
document.addEventListener('keydown',e=>{
 if(byId('retell').hidden||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();draw(num+(e.key==='ArrowLeft'?-1:1));
 }
});
const dialog=byId('pdfDialog');
byId('closeDialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
for(const button of document.querySelectorAll('button[data-pdf]')){
 button.addEventListener('click',()=>{
  byId('dialogTitle').textContent=button.dataset.title;
  byId('dialogImage').src=button.querySelector('img').src;
  byId('dialogImage').alt=button.dataset.title;
  byId('dialogDownload').href=button.dataset.pdf;
  byId('dialogOpen').href=button.dataset.pdf;
  dialog.showModal();
 });
}
function route(){
 let target=location.hash.slice(1);
 if(!pages.some(e=>e.id===target))target='home';
 if(dialog.open)dialog.close();
 document.querySelectorAll('audio,video').forEach(e=>e.pause());
 for(const e of pages)e.hidden=e.id!==target;
 if(target!=='home')byId(target).querySelector('h1')?.focus({preventScroll:true});
 window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange',route);
draw(1);route();
