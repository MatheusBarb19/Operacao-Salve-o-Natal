const keys={left:false,right:false,jump:false};
function makePlayer(x){return{x,y:400,w:30,h:46,vx:0,vy:0,face:1,ground:null,coyote:0,buffer:0,held:false,inv:90,safe:x};}
function updatePlayer(p,lv){const dir=keys.right-keys.left,acc=lv.cfg.ice?.14:.8;
 if(dir){p.face=dir;p.vx+=Math.max(-acc,Math.min(acc,dir*5-p.vx));}else p.vx*=lv.cfg.ice?.97:.6;
 if(keys.jump&&!p.held)p.buffer=8;p.held=keys.jump;p.coyote=p.ground?7:p.coyote-1;
 if(p.buffer-->0&&p.coyote>0){p.vy=-12;p.buffer=p.coyote=0;Sound.sfx('jump');}
 if(!keys.jump&&p.vy<-4)p.vy=-4;
 p.vy=Math.min(p.vy+.55,12);if(p.ground&&p.ground.dx)p.x+=p.ground.dx;
 moveAndCollide(p,lv.solids);if(p.inv>0)p.inv--;
 if(p.ground&&!p.ground.dx&&p.ground.y===460)p.safe=p.ground.x+20;}
function drawPlayer(ctx,p,t,dead){if(p.inv%10>6&&!dead)return;ctx.save();ctx.translate(p.x+15,p.y+23);if(dead)ctx.rotate(t/8);
 ctx.scale(p.face*.85,.85);ctx.translate(-20,-28);const x=0,y=0;
  // pernas
  ctx.fillStyle = "#263d59"; ctx.fillRect(x + 8, y + 39, 9, 14); ctx.fillRect(x + 23, y + 39, 9, 14);
  ctx.fillStyle = "#402b26"; ctx.fillRect(x + 5, y + 49, 14, 6); ctx.fillRect(x + 21, y + 49, 14, 6);
  // corpo
  ctx.fillStyle = "#c93442"; ctx.fillRect(x + 5, y + 19, 29, 25);
  ctx.fillStyle = "#fff4df"; ctx.fillRect(x + 5, y + 38, 29, 5); ctx.fillRect(x + 17, y + 20, 5, 22);
  // rosto e barba
  ctx.fillStyle = "#f2bd91"; ctx.fillRect(x + 8, y + 7, 25, 19);
  ctx.fillStyle = "#fff"; ctx.fillRect(x + 6, y + 18, 29, 13); ctx.fillRect(x + 12, y + 25, 17, 5);
  ctx.fillStyle = "#222"; ctx.fillRect(x + 25, y + 14, 3, 3);
  // gorro
  ctx.fillStyle = "#c93442"; ctx.fillRect(x + 7, y + 2, 27, 8); ctx.fillRect(x + 17, y - 5, 15, 8);
  ctx.fillStyle = "#fff"; ctx.fillRect(x + 5, y + 7, 31, 5); ctx.fillRect(x + 29, y - 7, 8, 8);
  ctx.restore();}
