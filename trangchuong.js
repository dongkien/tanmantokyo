{
const D=document,$$=(s,r=D)=>[...r.querySelectorAll(s)],$=(s,r=D)=>r.querySelector(s);
// chép câu hỏi
$$('[data-chep]').forEach(b=>b.addEventListener('click',async()=>{
  const v=$('main'),q=$$('summary',v).map((s,i)=>`${i+1}. ${s.textContent}`);
  const t=`${$('h1',v).textContent}\n\n${q.join('\n')}\n\nThảo luận: ${$('.ban',v).textContent}`,cu=b.textContent;
  try{await navigator.clipboard.writeText(t);b.textContent='Đã chép'}catch{b.textContent='Trình duyệt không cho chép'}
  setTimeout(()=>b.textContent=cu,2000);
}));
}
