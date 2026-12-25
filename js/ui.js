const $=q=>document.querySelector(q);
const UI={action:null,
show(title,text,label,action){$('#screen h1').textContent=title;$('#overlayText').textContent=text;$('#go').textContent=label;this.action=action;$('#screen').hidden=false;},
hide(){$('#screen').hidden=true;},
hud(g){const items=[['🎁','PRESENTES',g.gifts],['❤️','VIDAS',g.lives],['⭐','PONTOS',g.score],['🏁','FASE',g.level+1],['⏱️','TEMPO',Math.ceil(g.time/60)]];
 const html=items.map(([i,n,v])=>`<div class="hud-item"><span>${i}</span><div><small>${n}</small><strong>${v}</strong></div></div>`).join('');
 if(html!==this.last){$('#hud').innerHTML=this.last=html;}
 $('#bossbar').hidden=!g.boss;if(g.boss)$('#bossbar b').style.width=g.boss.hp/9*100+'%';}};
