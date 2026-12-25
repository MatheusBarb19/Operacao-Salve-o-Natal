function makeEnemy(g,speed,chief){const w=chief?48:30,h=chief?56:32;
 return{x:g.x+g.w*.65,y:g.y-h,w,h,vx:-speed,vy:0,speed,min:g.x+(chief?20:g.w*.3),max:g.x+g.w,hp:chief?3:1,chief,inv:0};}
function updateEnemy(e,p,lv){const near=Math.abs(p.x-e.x)<260&&p.x>e.min-30&&p.x<e.max;
 if((lv.cfg.chase||e.chief)&&near)e.vx=Math.sign(p.x-e.x)*e.speed*(e.chief?1.3:1.1);
 else if(!e.vx)e.vx=e.speed;
 if(lv.cfg.hop&&near&&e.ground&&Math.random()<.02)e.vy=-9;
 e.vy+=.55;const v=e.vx;moveAndCollide(e,lv.solids);e.vx=v;
 if(e.x<e.min){e.x=e.min;e.vx=e.speed;}if(e.x+e.w>e.max){e.x=e.max-e.w;e.vx=-e.speed;}if(e.inv>0)e.inv--;}
function drawEnemy(c,e,t){if(e.inv%8>4)return;const{x,y,w,h}=e;c.fillStyle=e.chief?'#6fbf2a':'#3f9b6a';c.fillRect(x,y+h*.2,w,h*.7);
 c.beginPath();c.moveTo(x,y+h*.3);c.lineTo(x+w/2,y-8);c.lineTo(x+w,y+h*.3);c.fillStyle='#5b2a86';c.fill();
 c.fillStyle='#ffe14d';c.fillRect(x+w*.2,y+h*.35,w*.2,5);c.fillRect(x+w*.6,y+h*.35,w*.2,5);
 c.fillStyle='#222';const s=Math.sin(t/5)*3;c.fillRect(x+2+s,y+h-5,9,5);c.fillRect(x+w-11-s,y+h-5,9,5);}
