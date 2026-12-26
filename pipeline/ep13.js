const CONFIG={
  episodeNumber:13,
  slug:'programmable-machine',
  inventionName:'The Programmable Machine',
  inventionTitle:'A flute that plays itself',
  inventorName:'The Banu Musa',
  inventorFullName:'Muhammad, Ahmad and al-Hasan ibn Musa ibn Shakir',
  inventorArabic:'بنو موسى بن شاكر',
  century:'9th Century',
  city:'Baghdad',
  portrait:{turban:1,beard:1},
  hookAncientCaption:'Baghdad · c. 850',
  problemTitle:'One machine, one trick',
  legacyCities:[
    {name:'Baghdad',lon:44.4,lat:33.3,note:'self-playing flute, c. 850',align:'right',dy:-14},
    {name:'Geneva',lon:6.1,lat:46.2,note:'music boxes, 1790s',align:'left',dy:-30},
    {name:'Lyon',lon:4.8,lat:45.8,note:'Jacquard punch-card loom, 1804',align:'left',dy:40},
    {name:'London',lon:-0.1,lat:51.5,note:'Babbage, punch cards, 1830s',align:'left'}
  ],
  todayLine:'Swap the program, change the behaviour: every computer.',
  endCredit:'Banu Musa · Baghdad · 9th century',
  nextTeaser:'Testing Medicines',
  outroLine:'Which invention should be No. 016?',
  shotList:[
    ['Hook','A phone full of coloured code lines morphs into an ink drawing of a pinned cylinder and flute.'],
    ['Person','Medallion with music notes. "بنو موسى بن شاكر", "The Banu Musa", "9th Century • Baghdad", three brothers.'],
    ['Problem','A Greek-style automaton bird repeating one note: one machine, one trick.'],
    ['Invention','(1) Water power pushes air into a flute. (2) A pinned cylinder rotates. (3) Pins lift levers that open finger holes, and notes float out. (4) The cylinder swaps for a new pin pattern.'],
    ['Legacy','Baghdad, Geneva (music boxes), Lyon (Jacquard loom), London (Babbage).'],
    ['End','No. 013, next: Testing Medicines.']
  ],
  sources:[
    'Teun Koetsier, "On the prehistory of programmable machines: musical automata, looms, calculators", Mechanism and Machine Theory 36 (2001).',
    'ZKM Center for Art and Media Karlsruhe, "Allah\'s Automata" exhibition and reconstruction of the Banu Musa self-playing instrument.'
  ],
  accuracyNote:"'One of the earliest programmable machines' is the hedged form of a claim Koetsier and others make. The Banu Musa built on Greek automata by Heron and Philo. The legacy stops show how the idea of stored instructions reappeared later. They make no claim that music boxes or Jacquard copied the Banu Musa directly."
};

const EP=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);const INK='#4a2c14';
  const PAT=[[0,2,4,6],[1,3,5,7],[0,3,6,9],[2,5,8,10],[1,4,7,9],[0,5,10,11]];
  function machine(g,K,t,step,sp,ink,patShift){
    const fx=-330,fy=-250,FL=640,holes=6;
    if(!ink&&step>=0){g.fillStyle=K.brass(g,0,-30,0,30);K.rr(g,fx,fy-22,FL,44,22);g.fill();}else{g.strokeStyle=ink;g.lineWidth=2.5;g.strokeRect(fx,fy-22,FL,44);}
    const cylX=-200,cylY=80,CW=420,CH=170;const rot=t*.9;
    if(!ink){g.fillStyle=K.radial(g,cylX+CW/2,cylY,CW*.7,[[0,'#9a6a3a'],[1,'#4a2a10']]);K.rr(g,cylX,cylY-CH/2,CW,CH,30);g.fill();g.fillStyle='rgba(255,255,255,.12)';g.fillRect(cylX,cylY-CH/2+20,CW,24);}
    else{g.strokeStyle=ink;g.lineWidth=2.5;g.strokeRect(cylX,cylY-CH/2,CW,CH);}
    const act=new Array(holes).fill(0);
    for(let r=0;r<12;r++){const ang=((r/12)*Math.PI*2+rot)%(Math.PI*2);if(ang>Math.PI)continue;const y=cylY+Math.cos(ang)*CH/2*.9;const vis=Math.sin(ang);
      for(let h=0;h<holes;h++){if(!(PAT[(r+patShift)%PAT.length].includes(h)||((r*7+h*3+patShift)%5===0)))continue;const x=cylX+40+h*(CW-80)/(holes-1);
        if(ink){g.fillStyle=ink;g.beginPath();g.arc(x,y,4,0,7);g.fill();continue;}
        g.fillStyle=`rgba(246,227,160,${.4+.6*vis})`;g.beginPath();g.arc(x,y,6+4*vis,0,7);g.fill();if(Math.abs(ang-Math.PI/2)<.25)act[h]=1;}}
    for(let h=0;h<holes;h++){const x=cylX+40+h*(CW-80)/(holes-1);const hx=fx+120+h*80;const up=act[h]&&step>=2;
      g.strokeStyle=ink||(up?K.C.goldL:'#8a6a3a');g.lineWidth=ink?2.5:6;g.beginPath();g.moveTo(x,cylY-CH/2-10-(up?20:0));g.lineTo(hx,fy+30-(up?10:0));g.stroke();
      g.fillStyle=ink?'transparent':(up?'#2a1a08':'#d9b25a');if(!ink){g.beginPath();g.arc(hx,fy,10,0,7);g.fill();}else{g.strokeStyle=ink;g.beginPath();g.arc(hx,fy,8,0,7);g.stroke();}
      if(up&&!ink){K.text(g,'♪',hx+30,fy-40-((t*60+h*20)%80),{font:`700 40px ${K.F.in}`,color:K.C.goldL,a:.9});}}
    if(!ink){g.fillStyle='rgba(60,120,140,.6)';K.rr(g,280,-40,150,260,14);g.fill();g.fillStyle='rgba(150,210,235,.5)';const lv=.5+.2*Math.sin(t);g.fillRect(286,-34+(1-lv)*248,138,lv*248);
      g.strokeStyle='#6b4a1c';g.lineWidth=12;g.beginPath();g.moveTo(355,-40);g.lineTo(355,fy);g.lineTo(fx+FL,fy);g.stroke();
      if(step>=0){g.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<8;i++){const ph=(t*1.2+i/8)%1;const x=355,y=-40-ph*(-40-fy);if(ph<.85){g.beginPath();g.arc(x+Math.sin(i)*3,y,5,0,7);g.fill();}else{g.beginPath();g.arc(fx+FL-(ph-.85)/.15*200,fy,4,0,7);g.fill();}}}}
  }
  return{
    drawModern(g,t,K){K.shadow(g,20,285,230,40,.5);g.fillStyle='#16181b';K.rr(g,-160,-290,320,570,50);g.fill();g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=3;g.stroke();
      g.save();K.rr(g,-146,-276,292,542,40);g.clip();g.fillStyle='#0f1620';g.fillRect(-150,-280,300,560);const R=K.rng(6);const cols=['#c678dd','#61afef','#98c379','#e5c07b','#e06c75'];
      for(let i=0;i<20;i++){const y=-250+i*26-((t*20)%26);let x=-120+(R()<.3?24:0)+(R()<.2?24:0);for(let k=0;k<3;k++){const w=20+R()*70;g.fillStyle=cols[Math.floor(R()*5)];K.rr(g,x,y,w,12,6);g.fill();x+=w+10;}}g.restore();},
    drawAncient(g,t,K){g.save();g.rotate(.02);K.parchment(g,-280,-280,560,560,13);g.save();g.scale(.6,.6);g.translate(0,40);machine(g,K,0,-1,0,INK,0);g.restore();K.scribble(g,-240,-250,480,2,28,4,INK,.8);g.restore();},
    drawProp(g,t,K){K.text(g,'♪',-10,15,{font:`700 56px ${K.F.in}`,color:K.C.goldL});K.text(g,'♫',25,-10,{font:`700 40px ${K.F.in}`,color:K.C.goldL,a:.8});},
    drawProblem(g,lt,K){g.fillStyle=K.brass(g,-80,0,80,0);g.beginPath();g.moveTo(-90,240);g.lineTo(90,240);g.lineTo(50,60);g.lineTo(-50,60);g.closePath();g.fill();
      g.save();g.translate(0,0);g.rotate(Math.sin(lt*4)*.05);g.fillStyle=K.brass(g,-90,-80,90,40);g.beginPath();g.ellipse(0,0,110,60,0,0,7);g.fill();g.beginPath();g.arc(90,-50,40,0,7);g.fill();g.beginPath();g.moveTo(125,-55);g.lineTo(175,-45);g.lineTo(125,-35);g.fill();g.beginPath();g.moveTo(-100,-10);g.lineTo(-190,-60);g.lineTo(-170,10);g.fill();g.fillStyle='#2a1a08';g.beginPath();g.arc(100,-58,6,0,7);g.fill();g.restore();
      const ph=(lt*1.5)%1;K.text(g,'♪',200,-120-ph*80,{font:`700 60px ${K.F.in}`,color:K.C.goldL,a:1-ph});
      const p=.5+.5*Math.sin(lt*2.4);K.text(g,'?',-330,-60,{font:`700 160px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*p});K.label(g,'Same sound, every time',0,310,.95,'center',22);},
    drawInvention(g,step,sp,lt,K){
      let shift=0,slide=0;if(step===3){slide=Math.sin(cl((sp-.15)*2.2)*Math.PI);shift=sp>.45?3:0;}
      g.save();g.translate(slide*-560,0);machine(g,K,lt,step,sp,null,shift);g.restore();
      const L=[[355,-120,40,-360,'Water pushes air'],[-120,60,-380,320,'Pinned cylinder'],[-150,-120,-380,-360,'Pins lift levers'],[0,80,-380,320,'New cylinder, new tune']][step];
      K.callout(g,L[0],L[1],L[2],L[3],L[4],eo(sp*3),'left');
    }
  };
})();
