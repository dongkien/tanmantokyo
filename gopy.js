{
const f=document.querySelector('.gopy form');
if(f)f.addEventListener('submit',async ev=>{
  ev.preventDefault();
  const bao=f.querySelector('.bao'),nut=f.querySelector('button'),o=f.querySelector('textarea'),d=new FormData(f);
  if(!o.value.trim()){bao.textContent='Bạn chưa viết góp ý.';o.focus();return}
  const bay=d.get('website');d.delete('website');
  d.set(o.name,`[${f.dataset.noi}] ${o.value.trim()}`);
  nut.disabled=true;bao.textContent='Đang gửi...';
  try{
    if(!bay)await fetch(f.action,{method:'POST',mode:'no-cors',body:new URLSearchParams(d)});
    f.reset();bao.textContent='Đã gửi. Cảm ơn bạn đã viết cho tác giả.';
  }catch{bao.textContent='Chưa gửi được, có thể do mất mạng. Phần bạn viết vẫn còn đây, xin bấm gửi lại.'}
  nut.disabled=false;
});
}
