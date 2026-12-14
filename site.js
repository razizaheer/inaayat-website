{
const h=document.documentElement;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
for(const [id,cls] of [['calm','calm'],['large','large']]){
  const b=document.getElementById(id);
  const on=get('inaayat-'+cls)==='1';
  h.classList.toggle(cls,on);
  if(b){b.setAttribute('aria-pressed',on);b.addEventListener('click',()=>{const v=!h.classList.contains(cls);h.classList.toggle(cls,v);b.setAttribute('aria-pressed',v);set('inaayat-'+cls,v?'1':'0')})}
}
const f=document.getElementById('find');
if(f)f.addEventListener('submit',e=>{e.preventDefault();document.getElementById('findmsg').textContent='The directory of checked places is the next part to build. Until then, the places below are where to start.'});
}
