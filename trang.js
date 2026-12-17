{
const D=document,$$=(s,r=D)=>[...r.querySelectorAll(s)],$=(s,r=D)=>r.querySelector(s);
D.documentElement.classList.add('js');
const views=$$('.view'),tieude=D.title;
function mo(){
  const c=/^#chuong-(\d+)$/.exec(location.hash);if(c&&CHUONG[c[1]])return location.replace(CHUONG[c[1]]);
  const id=location.hash.slice(1)||'trang-chu',v=views.find(x=>x.id===id)||views[0];
  views.forEach(x=>x.classList.toggle('on',x===v));
  $$('header nav a').forEach(a=>{const c=a.hash==='#'+v.id;c?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(c)a.parentNode.scrollLeft=a.offsetLeft-60});
  const h=$('h1',v)?.textContent;D.title=v.id==='trang-chu'?tieude:h+' · Tản mạn Tokyo';
  scrollTo(0,0);
}
addEventListener('hashchange',mo);mo();
// lọc theo học phần
function loc(f){
  $$('.chip button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));
  $$('#tn .q,#vd .q').forEach(q=>q.hidden=!!f&&q.dataset.hp!==f);
  $$('.chung').forEach(x=>x.hidden=!!f);diem();
}
$('.chip').addEventListener('click',e=>{const b=e.target.closest('button');if(b)loc(b.dataset.f)});
$$('[data-loc]').forEach(a=>a.addEventListener('click',()=>loc(a.dataset.loc)));
// trắc nghiệm
const chon={};
function diem(){
  const q=$$('#tn .q:not([hidden])'),l=q.filter(x=>x.dataset.kq),d=l.filter(x=>x.dataset.kq==='1');
  $('#diem').textContent=l.length?`Đúng ${d.length} trên ${l.length} câu đã làm, còn ${q.length-l.length} câu.`:`${q.length} câu. Chọn một phương án để xem giải thích.`;
}
$('#tn').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const f=b.closest('fieldset'),bs=$$('button',f),d=+f.dataset.d,i=bs.indexOf(b);
  bs.forEach(x=>x.disabled=true);bs[d].classList.add('dung1');if(i!==d)b.classList.add('sai');
  f.dataset.kq=i===d?1:0;chon[$$('#tn fieldset').indexOf(f)]=i;const g=$('.gt',f);g.prepend(i===d?'Đúng. ':'Chưa đúng. ');g.hidden=false;diem();
});
diem();
// tìm khái niệm, không cần gõ dấu
const bo=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
const kn=$$('.kn').map(x=>[x,bo(x.textContent)]),tim=$('#tim');
function tk(){const t=bo(tim.value.trim());let n=0;kn.forEach(([x,s])=>{x.hidden=!s.includes(t);n+=!x.hidden});$('#dem').textContent=t?(n?`Có ${n} khái niệm.`:'Không có khái niệm nào khớp. Thử một từ ngắn hơn.'):''}
tim.addEventListener('input',tk);
const tu=new URLSearchParams(location.search).get('kn');if(tu){tim.value=tu;tk()}
// dải ảnh trích dẫn
const dai=$('#the10'),nut=$$('[data-luot]');
const buoc=d=>dai.scrollBy({left:d*(dai.children[1].offsetLeft-dai.children[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const het=()=>{nut[0].disabled=dai.scrollLeft<4;nut[1].disabled=dai.clientWidth>0&&dai.scrollLeft+dai.clientWidth>dai.scrollWidth-4};
nut.forEach(b=>b.addEventListener('click',()=>buoc(+b.dataset.luot)));
dai.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();buoc(d)}});
dai.addEventListener('scroll',het,{passive:true});het();
// giữ câu đã làm và chữ đang tìm khi trang được cập nhật
const hot=window.claude?.hot,nap=d=>{
  for(const[k,i]of Object.entries(d?.chon||{}))$$('button',$$('#tn fieldset')[k]||D)[i]?.click();
  if(d?.t){tim.value=d.t;tk()}
};
hot?.snapshot?.(()=>({chon,t:tim.value}));
hot?.ready?hot.ready(nap):nap(hot?.data);
}
