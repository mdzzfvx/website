// Splash
window.onload = () => {
setTimeout(()=> {
document.getElementById("splash").style.display="none";
},2000);
};

// Order WA
function order(product){
const phone="6287833947151"; // GANTI NOMOR ADMIN
const text=`Halo admin mdzzxiters, saya ingin order ${product}`;
window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`);
}

// Particles Line Connected
const c=document.getElementById("particles");
const x=c.getContext("2d");
c.width=innerWidth;
c.height=innerHeight;

let p=[];
for(let i=0;i<90;i++){
p.push({
x:Math.random()*c.width,
y:Math.random()*c.height,
vx:(Math.random()-.5)*.6,
vy:(Math.random()-.5)*.6
});
}

function anim(){
x.clearRect(0,0,c.width,c.height);
p.forEach(a=>{
a.x+=a.vx;
a.y+=a.vy;
if(a.x<0||a.x>c.width)a.vx*=-1;
if(a.y<0||a.y>c.height)a.vy*=-1;

x.fillStyle="#00bfff";
x.fillRect(a.x,a.y,2,2);

p.forEach(b=>{
let d=Math.hypot(a.x-b.x,a.y-b.y);
if(d<130){
x.strokeStyle="rgba(0,191,255,.15)";
x.beginPath();
x.moveTo(a.x,a.y);
x.lineTo(b.x,b.y);
x.stroke();
}
});
});
requestAnimationFrame(anim);
}
anim();
