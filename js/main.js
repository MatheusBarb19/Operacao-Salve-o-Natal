const ctx=$('#game').getContext('2d');let G,tick=0;
function loadLevel(i){const lv=buildLevel(i);Object.assign(G,{level:i,lv,p:makePlayer(60),boss:lv.cfg.arena?makeBoss():null,time:lv.cfg.time*60,cam:0,dying:0});}
function play(){UI.hide();G.state='play';Object.keys(keys).forEach(k=>keys[k]=false);if(Sound.ctx)Sound.ctx.resume();Sound.music(G.level);$('#status').textContent=`Fase ${G.level+1}: ${LEVELS[G.level].name}`;}
function newGame(){Sound.init();G={lives:3,score:0,gifts:0};loadLevel(0);play();}
function home(){Sound.stop();G={lives:3,score:0,gifts:0};loadLevel(0);G.state='menu';
 UI.show('Operação: Salve o Natal!','Resmungo roubou os presentes. Setas ou A/D movem, Espaço pula, ESC pausa. Pule sobre os inimigos!','Começar',newGame);}
function pause(){if(G.state==='play'){G.state='pause';if(Sound.ctx)Sound.ctx.suspend();UI.show('Pausado','Respire fundo, Noel.','Continuar',play);}else if(G.state==='pause')play();}
function end(state,title,text,label,fn){G.state=state;Sound.stop();UI.show(title,text,label,fn);}
function hurt(fall){const p=G.p;if(G.dying||(!fall&&p.inv>0))return;G.lives--;Sound.sfx('hurt');
 if(G.lives<=0||fall==='time'){G.dying=80;Sound.stop();Sound.sfx('lose');return;}
 p.inv=120;if(fall){Object.assign(p,{x:p.safe,y:380,vx:0,vy:0});}else{p.vy=-8;p.vx=-p.face*7;}}
function stomp(t){return G.p.vy>0&&G.p.y+G.p.h-t.y<22;}
function update(){const{p,lv,boss}=G;
 if(G.dying){if(--G.dying===0){if(G.lives<=0)end('over','Fim de jogo',`Pontuação: ${G.score}`,'Jogar de novo',newGame);
   else end('over','O tempo acabou',`Vidas restantes: ${G.lives}`,'Tentar a fase de novo',()=>{loadLevel(G.level);play();});}return;}
 if(boss&&boss.dead){if(++boss.dead>130){Sound.sfx('win');end('win','O Natal está salvo!',`Krampus foi derrotado. Pontuação final: ${G.score}`,'Nova campanha',newGame);}return;}
 for(const s of lv.solids)if(s.dx){s.x+=s.dx;if(s.x<s.min||s.x>s.max)s.dx*=-1;}
 updatePlayer(p,lv);
 if(p.y>560)hurt(true);
 if(--G.time<=0)hurt('time');
 lv.gifts=lv.gifts.filter(g=>{if(!hit(p,g))return true;G.gifts++;G.score+=100;Sound.sfx('gift');return false;});
 lv.enemies=lv.enemies.filter(e=>{updateEnemy(e,p,lv);if(!hit(p,e))return true;
  if(stomp(e)){p.vy=-10;Sound.sfx('stomp');if(e.inv)return true;e.inv=40;if(--e.hp>0)return true;G.score+=e.chief?1000:200;return false;}
  if(!e.inv)hurt();return true;});
 for(const t of lv.traps){t.t=(t.t||0)+1;
  if(t.type==='ice'){if(!t.on&&Math.abs(p.x-t.x)<90)t.on=true;if(t.on){t.vy+=.25;t.y+=t.vy;if(t.y>540){t.y=40;t.vy=0;t.on=false;}}}
  t.active=t.type!=='popup'||t.t%150>80;if(t.active&&hit(p,t))hurt();}
 if(boss){updateBoss(boss,p,lv);const ch=chainBox(boss);
  if(hit(p,boss)){if(stomp(boss)){p.vy=-11;p.vx=p.x<boss.x?-9:9;if(!boss.inv){boss.hp--;boss.inv=stageOf(boss)===2?100:70;G.score+=300;Sound.sfx('stomp');
      if(!boss.hp){boss.dead=1;boss.waves=[];boss.act=0;G.score+=5000;Sound.stop();}}}else if(boss.inv<30)hurt();}
  if((ch&&hit(p,ch))||boss.waves.some(w=>hit(p,w)))hurt();}
 if(lv.goal&&!G.dying&&hit(p,lv.goal)){G.score+=Math.ceil(G.time/60)*10;Sound.sfx('win');
  end('clear',`Fase ${G.level+1} concluída!`,`Presentes: ${G.gifts}. Pontos: ${G.score}.`,'Próxima fase',()=>{loadLevel(G.level+1);play();});}
 G.cam=Math.max(0,Math.min(lv.width-960,p.x-380));}
function draw(){const{lv,p,boss}=G,L=lv.cfg,c=ctx,g=c.createLinearGradient(0,0,0,540);g.addColorStop(0,L.sky[0]);g.addColorStop(1,L.sky[1]);c.fillStyle=g;c.fillRect(0,0,960,540);
 const poly=(col,pts)=>{c.fillStyle=col;c.beginPath();pts.forEach(([x,y])=>c.lineTo(x,y));c.fill();};
 c.fillStyle=G.level>2?'#c9424f':'#fff3bd';c.beginPath();c.arc(820,85,34,0,7);c.fill();
 if(G.level<2)for(let i=0;i<8;i++){const x=i*170-(G.cam*.15%170)-20;poly('#b8dce5',[[x,460],[x+95,230+(i%3)*25],[x+190,460]]);}
 for(let i=0;i<8;i++){const x=i*190-(G.cam*.4%190);
  if(G.level===0){c.fillStyle='#8d3b3b';c.fillRect(x,360,90,100);poly('#fff',[[x-10,365],[x+45,310],[x+100,365]]);c.fillStyle='#ffd966';c.fillRect(x+30,390,28,28);}
  if(G.level<2)drawTree(x+150,445,.9+(i%3)*.15);
  if(G.level===2){poly('#6c7aa8',[[x-60,460],[x+90,200],[x+240,460]]);poly('#fff',[[x+55,260],[x+90,200],[x+125,260]]);}
  if(G.level>2){c.fillStyle='#1b0d1f';c.fillRect(x,240+i%3*40,70,300);poly('#1b0d1f',[[x-8,242+i%3*40],[x+35,180+i%3*40],[x+78,242+i%3*40]]);}}
 c.save();c.translate(-G.cam,0);
 for(const s of lv.solids){c.fillStyle=L.arena||G.level===3?'#3a2b3f':L.ice?'#7fb8e0':'#5c9a62';c.fillRect(s.x,s.y,s.w,s.h);c.fillStyle=s.dx?'#e8b84a':G.level>2?'#83718f':'#fff';c.fillRect(s.x,s.y,s.w,7);}
 for(const q of lv.gifts){c.strokeStyle='#f5d36e';c.lineWidth=2;for(const d of[6,16]){c.beginPath();c.arc(q.x+d,q.y-1,5,Math.PI,0);c.stroke();}c.fillStyle='#d83d4b';c.fillRect(q.x,q.y,q.w,q.h);c.fillStyle='#ffd23f';c.fillRect(q.x+9,q.y,4,q.h);c.fillRect(q.x,q.y+9,q.w,4);}
 for(const t of lv.traps){if(t.type==='ice')poly('#d8f6ff',[[t.x,t.y],[t.x+t.w,t.y],[t.x+9,t.y+t.h]]);
  else{const h=t.active===false?4:18;for(let i=0;i<3;i++)poly('#e5e5ee',[[t.x+i*12,460],[t.x+i*12+6,460-h],[t.x+i*12+12,460]]);}}
 if(lv.goal){const q=lv.goal;c.fillStyle='#1d6b47';c.fillRect(q.x,q.y,q.w,q.h);c.fillStyle='#e8b84a';c.fillRect(q.x+20,q.y,10,q.h);c.fillRect(q.x,q.y-8,q.w,10);}
 lv.enemies.forEach(e=>drawEnemy(c,e,tick));if(boss)drawBoss(c,boss,tick);drawPlayer(c,p,tick,G.dying);c.restore();
 c.fillStyle='#fff';for(let i=0;i<70;i++)c.fillRect((i*137+Math.sin((tick+i*9)/40)*20+960)%960,(i*71+tick*(1+i%3*.4))%540,3,3);}
function drawTree(x, y, scale) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.fillStyle = "#70452f"; ctx.fillRect(-7, -10, 14, 25);
  ctx.fillStyle = "#145b43";
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(0, -105 + i * 30); ctx.lineTo(-34 + i * 5, -45 + i * 30); ctx.lineTo(34 - i * 5, -45 + i * 30); ctx.fill();
  }
  ctx.fillStyle = "#f5d36e"; ctx.fillRect(-3, -105, 6, 6);
  ctx.restore();
}

let last=0,acc=0;
function loop(now){acc+=Math.min(now-last,100);last=now;while(acc>=1000/60){if(G.state!=='pause'){tick++;if(G.state==='play')update();}acc-=1000/60;}draw();UI.hud(G);requestAnimationFrame(loop);}
const map={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',KeyW:'jump',ArrowUp:'jump'};
addEventListener('keydown',e=>{if(e.code==='Escape'&&!e.repeat)pause();const k=map[e.code];if(k&&G.state==='play'){e.preventDefault();keys[k]=true;}});
addEventListener('keyup',e=>{const k=map[e.code];if(k)keys[k]=false;});
document.querySelectorAll('[data-k]').forEach(b=>{b.onpointerdown=()=>keys[b.dataset.k]=true;b.onpointerup=b.onpointerleave=b.onpointercancel=()=>keys[b.dataset.k]=false;});
$('#go').onclick=()=>{$('#go').blur();UI.action();};
$('#pause').onclick=e=>{e.target.blur();pause();};
$('#restart').onclick=e=>{e.target.blur();if(Sound.ctx)Sound.ctx.resume();home();};
$('#mute').onclick=e=>{e.target.blur();e.target.textContent=Sound.toggle()?'Som: desligado':'Som: ligado';};
addEventListener('blur',()=>{if(G.state==='play')pause();});
home();requestAnimationFrame(loop);
