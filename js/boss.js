function makeBoss(){return{x:700,y:360,w:80,h:100,vx:0,vy:0,hp:9,inv:60,cool:100,act:0,face:-1,waves:[],dead:0,ground:null};}
const stageOf=b=>b.hp>6?0:b.hp>3?1:2;
function chainBox(b){if(b.act<=0||b.act>25)return null;const len=[260,330,400][stageOf(b)];return{x:b.face<0?b.x-len:b.x+b.w,y:434,w:len,h:16};}
function updateBoss(b,p,lv){const s=stageOf(b);if(b.inv>0)b.inv--;if(b.act>0)b.act--;else b.face=p.x<b.x?-1:1;
 b.vx=b.act>0||b.inv>30?0:b.face*[.6,1.2,2.1][s];
 if(--b.cool<=0){b.cool=[140,100,65][s];Sound.sfx('attack');
  if(s&&Math.random()<.5){for(const d of[-1,1])for(let k=0;k<s;k++)b.waves.push({x:b.x+b.w/2-d*k*150,y:432,w:24,h:28,vx:d*(3+s)});}
  else b.act=s===2?50:65;
  if(s===2&&b.ground&&Math.random()<.5){b.vy=-10;}}
 b.vy+=.55;moveAndCollide(b,lv.solids.filter(q=>q.y===460||q.h>100));
 b.waves.forEach(w=>w.x+=w.vx);b.waves=b.waves.filter(w=>w.x>-400&&w.x<1360);}
function drawBoss(c,b,t){const s=stageOf(b),ch=chainBox(b);
 if(s===2){c.fillStyle='rgba(255,40,40,'+(.12+.08*Math.sin(t/5))+')';c.fillRect(0,0,960,540);}
 for(const w of b.waves){c.fillStyle='#a04cff';c.beginPath();c.arc(w.x+12,w.y+14,14+Math.sin(t/3)*3,0,7);c.fill();}
 if(b.act>25){c.fillStyle='#ffd23f';c.font='bold 34px serif';c.fillText('!',b.x+35,b.y-30);}
 if(ch){c.strokeStyle='#cfd3da';c.lineWidth=4;for(let x=ch.x;x<ch.x+ch.w;x+=18){c.beginPath();c.ellipse(x+9,442,11,7,0,0,7);c.stroke();}}
 if(b.inv%10>6)return;c.save();c.translate(b.x+40,b.y+100);const k=b.dead?Math.max(0,1-b.dead/120):1;c.scale(k,k);
 c.fillStyle=s===2?'#6b1119':'#3b241c';c.fillRect(-40,-75,80,65);c.fillRect(-32,-100,64,40);c.fillRect(-32,-12,20,12);c.fillRect(12,-12,20,12);
 c.strokeStyle='#d9c7a0';c.lineWidth=9;for(const d of[-1,1]){c.beginPath();c.moveTo(d*22,-96);c.quadraticCurveTo(d*65,-115,d*42,-145);c.stroke();}
 c.fillStyle='#ffdd00';c.fillRect(-20,-88,11,8);c.fillRect(9,-88,11,8);c.fillStyle='#d62839';c.fillRect(-6,-70,12,22+Math.sin(t/8)*4);c.restore();}
