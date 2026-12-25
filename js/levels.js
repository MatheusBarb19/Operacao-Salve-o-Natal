const LEVELS=[
{name:'Vila Natalina',sky:['#77c5e5','#d8f1f4'],n:7,w:420,gap:90,speed:1,time:120},
{name:'Floresta Congelada',sky:['#245a73','#a9d8d8'],n:8,w:370,gap:125,speed:1.6,time:120,mov:1,spikes:1},
{name:'Montanhas do Gelo',sky:['#35406e','#b7c4ea'],n:9,w:340,gap:145,speed:2.1,time:130,mov:1,spikes:1,ice:1,icicles:1,chase:1},
{name:'Castelo das Sombras',sky:['#120c22','#4b2a5c'],n:10,w:320,gap:160,speed:2.7,time:140,mov:1,spikes:1,icicles:1,chase:1,popup:1,hop:1},
{name:'Reino do Krampus',sky:['#14040a','#5a1220'],time:180,arena:1}];
function buildLevel(i){const L=LEVELS[i],lv={cfg:L,solids:[],gifts:[],enemies:[],traps:[],goal:null,width:960};
 const gift=(x,y)=>lv.gifts.push({x,y,w:22,h:22});
 if(L.arena){lv.solids.push({x:0,y:460,w:960,h:80},{x:90,y:365,w:130,h:18},{x:740,y:365,w:130,h:18},{x:-40,y:0,w:40,h:540},{x:960,y:0,w:40,h:540});return lv;}
 lv.solids.push({x:-40,y:0,w:40,h:540});let x=0;
 for(let k=0;k<L.n;k++){const w=L.w+(k%3)*30,g={x,y:460,w,h:80};lv.solids.push(g);gift(x+90,420);
  if(k%2){lv.solids.push({x:x+110,y:360,w:110,h:18});gift(x+155,325);}
  if(k){const boss=(i===0||i===3)&&k===L.n-2;
   lv.enemies.push(makeEnemy(g,L.speed,boss));
   if(i>1&&k%2===0)lv.enemies.push(makeEnemy(g,L.speed*.8,false));
   if(L.spikes&&k%2===0)lv.traps.push({type:L.popup?'popup':'spike',x:x+w*.55,y:442,w:36,h:18,t:k*30});
   if(L.icicles&&k%2)lv.traps.push({type:'ice',x:x+w*.7,y:40,w:18,h:40,vy:0,on:false});}
  x+=w;if(k===L.n-1)break;
  if(L.mov&&k%3===1){const gap=270;lv.solids.push({x:x+10,y:445,w:90,h:18,min:x+10,max:x+gap-100,dx:1+i*.35});gift(x+gap/2,380);x+=gap;}
  else x+=L.gap;}
 lv.width=x;lv.goal={x:x-80,y:390,w:50,h:70};return lv;}
