// Parametric braid. Draw once at display density. The overlay animates independently.
(() => {
const el=document.querySelector('#light'), c=el.getContext('2d');
if(!c)return;
const size=el.width=el.height=innerWidth<680?850:1350;
c.scale(size/800,size/800);c.translate(400,400);
let state=42;
const rand=()=> (state=Math.imul(1664525,state)+1013904223>>>0)/4294967296;
const {sin,cos,PI}=Math, tau=2*PI;
c.globalCompositeOperation='lighter';
function halo(x,y,r,color,intensity) {
 let g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,'rgba('+color+','+intensity+')');g.addColorStop(1,'rgba('+color+',0)');
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
}
halo(-105,-90,260,'0,171,220',.13);halo(85,115,290,'44,61,240',.2);
for(let j=0;j<2200;j++){
 let t=rand()*tau,r=105+rand()*310,x=r*cos(t),y=r*sin(t),p=rand()**5*1.5+.28;
 c.fillStyle='rgba(115,215,255,'+(rand()*.7*(1-r/440))+')'; c.fillRect(x,y,p,p);
}
// Each filament follows a tilted, twisted torus. Project from three dimensions.
function point(t,u,drift=0){
 const twist=1.5*t+.48, w=108*u, bend=.24*sin(3*t+.6);
 const radius=211+34*cos(3*t+.3)+w*cos(twist)+drift+13*sin(u*2.8*cos(.5*t)+3*t);
 const x=radius*cos(t),y=radius*sin(t),z=w*sin(twist)+84*sin(3*t+.4)+22*sin(t*2.0+u*cos(.5*t));
 const X=x+.19*z,Y=y*.87+.47*z,Z=-y*.47+.87*z;
 const d=930/(1020-Z);
 return [(X*.87+Y*.5)*d,(-X*.5+Y*.87)*d,Z,bend];
}
const palette=[[46,125,255],[78,67,237],[97,73,246],[14,146,255],[13,235,228],[53,240,216],[22,206,240],[46,125,255]];
const strands=210,steps=376;
for(let s=0;s<strands+50;s++){
 const fine=s>=strands, u=fine?rand()*2.65-1.325:s/(strands-1)*2-1,
 drift=fine?(rand()-.5)*55:(rand()-.5)*1.8;
 const intensity=fine?.13:.14+.34*rand()**3+.5*Math.pow(Math.abs(u),12);
 c.lineWidth=fine?.53:.55+rand()*.5;
 let prev=point(0,u,drift);
 for(let i=1;i<=steps;i++){
  const t=tau*i/steps, v=point(t,u,drift), f=(7*i/steps+.33*u*cos(.5*t)+7)%7, n=Math.floor(f),q=f-n;
  const col=palette[n].map((k,j)=>Math.floor(k*(1-q)+palette[n+1][j]*q));
  const alpha=intensity*(.66+v[2]/520)*(.73+.27*cos(4*t+u*cos(.5*t)*1.8-.5));
  c.strokeStyle='rgba('+col.join(',')+','+alpha+')';c.beginPath();c.moveTo(prev[0],prev[1]);c.lineTo(v[0],v[1]);c.stroke();
  if(rand()<.027){
   const k=rand()**4*1.55+.35;
   c.beginPath();c.fillStyle='rgba('+col.join(',')+',.64)';c.arc(v[0],v[1],k,0,tau);c.fill();
  }
  prev=v;
 }
}
for(let i=0;i<42;i++){
 const t=rand()*tau,u=rand()*2.45-1.22,[x,y]=point(t,u,rand()*32);
 const color=y<0?'42,224,255':'84,114,255';
 halo(x,y,16+rand()*25,color,.16);halo(x,y,6,color,.56);halo(x,y,2.8,'200,255,255',.92);
}
// Let a few points of light travel along the strands. No work while offscreen.
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const sparks=Array.from({length:15},(_,i)=>{
 const node=document.createElement('i');
 el.parentElement.append(node);
 return {node,u:rand()*1.95-.975,t:tau*rand(),speed:(.00019+rand()*.00019)*(i%4?-1:1)};
});
let id,visible=false,previous=-100;
function frame(ms){
 if(ms-previous>32){
  previous=ms;
  for(const {node,u,t,speed} of sparks){
   const [x,y,z]=point(t+ms*speed,u);
   node.style.transform='translate('+x*0.125+'cqw,'+y*0.125+'cqw) scale('+(1+z/390)+')';
  }
 }
 id=requestAnimationFrame(frame)
}
function sync(){
 cancelAnimationFrame(id);
 if(visible&&!motion.matches)id=requestAnimationFrame(frame)
}
motion.addEventListener('change',sync);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(el);
})();

// One small field of light spans the viewport. Only the colors move, never the layout.
(() => {
 const canvas=document.querySelector('#aurora');
 const toggle=document.querySelector('#backgroundMotion');
 const ctx=canvas.getContext('2d',{alpha:false});
 if(!ctx)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const {sin,cos}=Math;
 let image,paused=false,elapsed=0,previous=null,frameId;

 // Paint two curved ribbons with a broad falloff and a narrower luminous edge.
 function draw(t){
  const {width:w,height:h,data}=image;
  const crest=.32+.16*sin(t*.73);
  const trough=.69+.15*cos(.96*t);
  for(let i=0;i<w;i++){
   const x=i/w;
   const a=crest+.23*sin(5.3*x-t-.9)+.055*cos(11*x+.51*t);
   const b=trough+.23*cos(4.7*x+.82*t)+.06*sin(9*x-.73*t);
   const bend=.06+.055*sin(7*x+.65*t);
   const teal=.5+.5*cos(4.4*x-1.15*t);
   const violet=.5+.5*sin(4.6*x-t-2.4);
   const strength=.46+.42*(2*x-1)**2+.12*sin(8*x+t);
   for(let j=0,k=4*i;j<h;j++,k+=4*w){
    const y=j/h, u=y-a, v=y-b;
    const light=strength*(.67/(1+19*u*u)+.38/(1+390*u*u)+.17/(1+2300*(u+bend)*(u+bend)));
    const glow=strength*(.68/(1+17*v*v)+.42/(1+280*v*v)+.16/(1+1500*(v-bend)*(v-bend)));
    const r=5+(15-15*teal)*light+(8+66*violet)*glow;
    const g=12+(39+49*teal)*light+(56-35*violet)*glow;
    const blue=25+(106-35*teal)*light+(95+18*violet)*glow;
    // Limit brightness where the curves cross so muted copy stays legible.
    const energy=.213*r*r+.715*g*g+.072*blue*blue;
    const gain=energy>4900 ? 70/Math.sqrt(energy) : 1;
    data[k]=r*gain;
    data[k+1]=g*gain;
    data[k+2]=blue*gain;
    data[k+3]=255;
   }
  }
  ctx.putImageData(image,0,0);
 }
 function resize(){
  const scale=Math.min(.3,360/innerWidth,300/innerHeight);
  const w=Math.max(1,Math.round(innerWidth*scale)),h=Math.max(1,Math.round(innerHeight*scale));
  if(image && image.width===w && image.height===h)return;
  canvas.width=w;
  canvas.height=h;
  image=ctx.createImageData(w,h);
  draw(elapsed);
 }
 function frame(now){
  if(previous===null)previous=now;
  if(now-previous>=40){
   elapsed+=Math.min(100,now-previous)*.00017;
   previous=now;
   draw(elapsed);
  }
  frameId=requestAnimationFrame(frame);
 }
 function sync(){
  cancelAnimationFrame(frameId);
  previous=null;
  const enabled=!reduced.matches;
  canvas.hidden=toggle.hidden=!enabled;
  document.body.classList.toggle('hasAurora',enabled);
  if(!enabled || document.hidden)return;
  resize();
  if(!paused)frameId=requestAnimationFrame(frame);
 }
 toggle.onclick=()=>{
  paused=!paused;
  document.body.toggleAttribute('data-still',paused);
  toggle.textContent=paused?'Resume background & poses':'Pause background & poses';
  sync();
 };
 reduced.addEventListener('change',sync);
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('resize',()=>{if(!canvas.hidden)resize()});
 sync();
})();
