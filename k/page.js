const big=document.getElementById("big"),ps=[...big.querySelectorAll(".s")];let run=0;
document.getElementById("play").onclick=async()=>{const me=++run;ps.forEach(p=>{p.getAnimations().forEach(a=>a.cancel());p.style.opacity=.13});
for(const p of ps){const l=p.getTotalLength();p.style.opacity=1;p.style.strokeDasharray=l+" 300";
await p.animate([{strokeDashoffset:l},{strokeDashoffset:0}],{duration:220+l*7,easing:"ease-in-out"}).finished.catch(()=>{});p.style.strokeDasharray="";if(me!==run)return}};
document.getElementById("print").onclick=()=>print();
