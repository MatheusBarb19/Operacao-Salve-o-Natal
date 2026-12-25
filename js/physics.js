const hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function moveAndCollide(e,solids){e.x+=e.vx;
 for(const s of solids)if(hit(e,s)){if(e.x+e.w/2<s.x+s.w/2)e.x=s.x-e.w;else e.x=s.x+s.w;e.vx=0;}
 e.y+=e.vy;e.ground=null;
 for(const s of solids)if(hit(e,s)){if(e.vy>=0){e.y=s.y-e.h;e.ground=s;}else e.y=s.y+s.h;e.vy=0;}}
