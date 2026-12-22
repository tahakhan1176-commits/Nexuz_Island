const pill = document.querySelector('#pill');
const modes = [
  '<i aria-label="Blinking companion"></i>',
  '<div class="cover"></div><span><small>NOW PLAYING</small>Night Drive</span><div class="bars"><u></u><u></u><u></u></div>',
  '<div class="ring"></div><span><small>FOCUS SESSION</small><time>17:30</time></span>',
  '<span><small>DOWNLOAD COMPLETE</small>Holiday photos.zip</span>'
];
let timer;
const buttons = document.querySelectorAll('button');
buttons.forEach((button,index) => button.onclick = () => {
  clearInterval(timer);
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b===button)));
  pill.classList.toggle('wide',index!==0);
  pill.innerHTML=modes[index];
  if(index===2){
    const end=Date.now()+1050000;
    timer=setInterval(()=>{
      const seconds=Math.max(0,Math.ceil((end-Date.now())/1000));
      pill.querySelector('time').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
      if(!seconds) clearInterval(timer);
    },1000);
  }
});
const canvas=document.querySelector('canvas');
const backWave=canvas.cloneNode(false);
canvas.before(backWave);
const waves=[backWave,canvas];
new IntersectionObserver(([entry])=>{
  for(const wave of waves) wave.style.animationPlayState=entry.isIntersecting?'running':'paused';
}).observe(canvas.parentElement);

new ResizeObserver(()=>{
  const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2);
  waves.forEach((wave,layer)=>{
    wave.width=w*d;wave.height=h*d;
    const ctx=wave.getContext('2d');
    ctx.scale(d,d);
    const colors=ctx.createLinearGradient(0,0,w,0);
    ['#007aff','#33dbff','#7e52ff','#f359bf','#ff9963'].forEach((c,i)=>colors.addColorStop(i/4,c));
    ctx.strokeStyle=colors;
    ctx.globalCompositeOperation='lighter';

    for(let i=0;i<=100;i++){
      const t=i/100;
      ctx.beginPath();
      for(let x=0;x<=w+3;x+=3){
        const a=x/w;
        const y=.5+.21*Math.sin(7*a+layer*2+t*1.7)+.105*Math.sin(14*a-t*2+layer)+.11*(t-.5);
        ctx.lineTo(x,h*(.5+(y-.5)*Math.min(1,Math.abs(a-.5)*3.7)));
      }
      ctx.globalAlpha=.025+.19*Math.pow(1-t,7);
      ctx.lineWidth=.85;
      ctx.stroke();
      if(i%10===0){
        ctx.lineWidth=34;ctx.globalAlpha=.024;ctx.stroke();
        ctx.lineWidth=92;ctx.globalAlpha=.012;ctx.stroke();
      }
    }
  });
}).observe(canvas);


