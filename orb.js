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
