/* Son Karargâh: oyunun tek müziği. Kayıt muzik-kayit.js içinde, oyun açıldıktan sonra arka planda yüklenir. */
const MUS=(()=>{
let on=true;try{on=localStorage.getItem('ko4-mz')!='0'}catch{}
const yol=(document.currentScript?.src||'muzik.js').replace(/muzik\.js/,'muzik-kayit.js');let el=null,yuk=null;
const coz=()=>{const s=atob(window.MZK),a=new Uint8Array(s.length);for(let i=0;i<a.length;i++)a[i]=s.charCodeAt(i);window.MZK='';const e=new Audio(URL.createObjectURL(new Blob([a],{type:'audio/mpeg'})));e.loop=true;e.volume=.85;e.preload='auto';return e};
const getir=()=>yuk||=new Promise((ok,no)=>{const s=document.createElement('script');s.src=yol;s.onload=()=>{s.remove();try{el=coz();ok()}catch(e){no(e)}};s.onerror=()=>{s.remove();no(Error('müzik inmedi'))};document.head.append(s)}).catch(()=>{yuk=null});
const cal=()=>{if(el&&on&&!document.hidden&&el.paused)el.play().catch(()=>{})};
async function play(){if(!on)return;if(!el)await getir();cal()}
function toggle(){on=!on;try{localStorage.setItem('ko4-mz',on?'1':'0')}catch{}on?play():el?.pause()}
/* açılışta başlar; tarayıcı dokunmadan çaldırmıyorsa ilk dokunuşta */
addEventListener('load',()=>setTimeout(play,400));
for(const o of['pointerup','touchend','keydown','click'])addEventListener(o,cal,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>document.hidden?el?.pause():cal());
return{play,toggle,get on(){return on},get cur(){return el&&!el.paused?'tek':''}}})();
