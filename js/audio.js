const Sound={ctx:null,master:null,timer:null,step:0,muted:false,
init(){if(this.ctx)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 const c=this.ctx=new C();this.master=c.createGain();this.master.gain.value=this.muted?0:1;this.master.connect(c.destination);
 const b=c.createBuffer(1,c.sampleRate*4,c.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(.6+.4*Math.sin(i/d.length*6.283));
 const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;s.loop=true;f.frequency.value=350;g.gain.value=.05;
 s.connect(f);f.connect(g);g.connect(this.master);s.start();},
tone(freq,dur,type='square',vol=.08,end=freq,delay=0){if(!this.ctx)return;const c=this.ctx,t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();
 o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(end,t+dur);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(this.master);o.start(t);o.stop(t+dur);},
sfx(n){const notes={jump:[[300,.15,'square',600]],gift:[[880,.08],[1320,.12]],hurt:[[220,.3,'sawtooth',80]],lose:[[330,.3],[247,.3],[165,.6]],
 attack:[[90,.4,'sawtooth',45]],win:[[523,.15],[659,.15],[784,.15],[1047,.5]],stomp:[[180,.12,'triangle',60]]}[n];
 notes.forEach((v,i)=>this.tone(v[0],v[1],v[2]||'square',.09,v[3]||v[0],i*.13));},
music(level){this.stop();const songs=[[330,330,330,0,330,330,330,0,330,392,262,294,330,0,0,0],[294,0,349,440,392,0,349,0,330,0,294,0,262,0,294,0],
 [392,440,494,0,587,494,440,0,392,330,392,0,440,0,0,0],[220,0,262,0,247,0,208,0,220,0,175,0,165,0,0,0],[110,110,131,110,156,147,110,104,110,110,165,156,147,131,117,104]];
 this.step=0;this.timer=setInterval(()=>{if(!this.ctx||this.ctx.state!=='running')return;const n=songs[level][this.step++%16];
 if(n)this.tone(n,.2,level>2?'sawtooth':'triangle',.05);},[220,240,200,280,150][level]);},
stop(){clearInterval(this.timer);this.timer=null;},
toggle(){this.muted=!this.muted;if(this.master)this.master.gain.value=this.muted?0:1;return this.muted;}};
