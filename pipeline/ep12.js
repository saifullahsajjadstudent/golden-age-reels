const CONFIG={
  episodeNumber:12,
  slug:'rainbow',
  inventionName:'The Rainbow',
  inventionTitle:'A raindrop made of glass',
  inventorName:'Kamal al-Din al-Farisi',
  inventorFullName:'Kamal al-Din Hasan ibn Ali ibn Hasan al-Farisi',
  inventorArabic:'كمال الدين الفارسي',
  century:'c. 1300',
  city:'Tabriz',
  portrait:{turban:1,beard:.9},
  hookAncientCaption:'Tabriz · c. 1300',
  problemTitle:'A reflection from a cloud?',
  legacyCities:[
    {name:'Tabriz',lon:46.3,lat:38.1,note:'Tanqih al-Manazir, c. 1300',align:'right',dy:-14},
    {name:'Freiberg',lon:13.3,lat:50.9,note:'Theodoric, same era, independently',align:'left',dy:34},
    {name:'Leiden',lon:4.5,lat:52.2,note:'Descartes, 1637',align:'left',dy:40},
    {name:'Cambridge',lon:0.1,lat:52.2,note:'Newton, 1670s',align:'right',dy:-10}
  ],
  todayLine:'Optics labs still model drops as spheres.',
  endCredit:'Al-Farisi · Tabriz · c. 1300',
  nextTeaser:'Programmable Machine',
  outroLine:'Which invention should be No. 016?',
  shotList:[
    ['Hook','A rainbow over hills morphs into a water-filled glass sphere on a brass stand.'],
    ['Person','Medallion with a small prism. "كمال الدين الفارسي", "Kamal al-Din al-Farisi", "c. 1300 • Tabriz".'],
    ['Problem','A cloud with reflected lines and a question mark: Aristotle\'s reflection idea.'],
    ['Invention','(1) A huge water sphere. (2) A beam through a slit in a dark room. (3) The ray refracts in, reflects off the back, refracts out. (4) It splits into colours fanning into a bow.'],
    ['Legacy','Tabriz, Freiberg (Theodoric, independently), Leiden (Descartes, 1637), Cambridge (Newton).'],
    ['End','No. 012, next: Programmable Machine.']
  ],
  sources:[
    'MacTutor / Dictionary of Scientific Biography, "Al-Farisi" (University of St Andrews), on his rainbow theory and sphere experiments.',
    'Hüseyin Gazi Topdemir, "Kamal al-Din al-Farisi\'s Explanation of the Rainbow", Muslim Heritage (2008).'
  ],
  accuracyNote:"Al-Farisi and Theodoric of Freiberg reached the same explanation independently, at about the same time, and the reel says so. Their account was qualitative. The full quantitative theory came later, with Descartes and then Newton on colour."
};

const EP=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);const INK='#4a2c14';
  const RB=['#e74c3c','#f39c12','#f1c40f','#2ecc71','#3498db','#5b4bc4','#8e44ad'];
  function sphere(g,K,x,y,R){g.fillStyle=K.radial(g,x-R*.3,y-R*.3,R*1.2,[[0,'rgba(220,245,255,.55)'],[.7,'rgba(120,190,220,.35)'],[1,'rgba(60,120,160,.5)']]);g.beginPath();g.arc(x,y,R,0,7);g.fill();g.strokeStyle='rgba(230,250,255,.8)';g.lineWidth=4;g.stroke();
    g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(x-R*.38,y-R*.42,R*.25,R*.1,-.7,0,7);g.fill();g.fillStyle='rgba(120,190,220,.25)';g.beginPath();g.arc(x,y,R,Math.PI*.05,Math.PI*.95);g.fill();}
  return{
    drawModern(g,t,K){g.save();g.beginPath();K.rr(g,-300,-280,600,560,30);g.clip();g.fillStyle=K.radial(g,0,-100,600,[[0,'#9ec9e0'],[1,'#466f88']]);g.fillRect(-300,-280,600,560);
      RB.forEach((c,i)=>{g.strokeStyle=c;g.globalAlpha=.75;g.lineWidth=16;g.beginPath();g.arc(0,260,330-i*16,Math.PI,0);g.stroke();});g.globalAlpha=1;
      g.fillStyle='#3f6b3a';g.beginPath();g.moveTo(-300,280);g.quadraticCurveTo(-120,110,60,200);g.quadraticCurveTo(200,140,300,190);g.lineTo(300,280);g.fill();g.fillStyle='#2e5229';g.beginPath();g.moveTo(-300,280);g.quadraticCurveTo(0,190,300,250);g.lineTo(300,280);g.fill();g.restore();
      g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=3;K.rr(g,-300,-280,600,560,30);g.stroke();},
    drawAncient(g,t,K){K.shadow(g,0,270,220,34,.5);g.fillStyle=K.brass(g,-120,0,120,0);g.beginPath();g.moveTo(-110,270);g.lineTo(110,270);g.lineTo(60,180);g.lineTo(-60,180);g.closePath();g.fill();sphere(g,K,0,-20,200);
      g.strokeStyle='rgba(255,250,220,.7)';g.lineWidth=5;g.beginPath();g.moveTo(-330,-160);g.lineTo(-150,-100);g.stroke();},
    drawProp(g,t,K){g.save();g.fillStyle='rgba(220,240,255,.4)';g.strokeStyle='rgba(230,250,255,.9)';g.lineWidth=3;g.beginPath();g.moveTo(0,-40);g.lineTo(38,30);g.lineTo(-38,30);g.closePath();g.fill();g.stroke();RB.forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(10,0);g.lineTo(60,-10+i*5);g.stroke();});g.restore();},
    drawProblem(g,lt,K){g.fillStyle='rgba(245,239,224,.85)';[[-120,-60,110],[0,-110,140],[130,-60,110],[0,-20,150]].forEach(c=>{g.beginPath();g.arc(c[0],c[1],c[2],0,7);g.fill();});
      g.fillStyle='rgba(180,180,175,.5)';g.fillRect(-260,40,520,40);
      g.strokeStyle='rgba(232,199,102,.7)';g.lineWidth=3;g.setLineDash([10,10]);for(let i=0;i<5;i++){g.beginPath();g.moveTo(-300,-260+i*30);g.lineTo(-40+i*30,0);g.lineTo(-300+i*40,250);g.stroke();}g.setLineDash([]);
      const p=.5+.5*Math.sin(lt*2.4);K.text(g,'?',360,-60,{font:`700 160px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*p});K.label(g,'Old idea: a reflection from a whole cloud',0,310,.95,'center',22);},
    drawInvention(g,step,sp,lt,K){const SX=60,SY=20,R=230;
      if(step>=1){g.fillStyle='rgba(2,8,8,.6)';g.fillRect(-460,-380,920,760);g.fillStyle='#3a2a1a';g.fillRect(-440,-380,26,250);g.fillRect(-440,-110,26,490);}
      sphere(g,K,SX,SY,R);
      if(step===0){K.callout(g,SX-120,SY-150,-300,-330,'Glass sphere of water',eo(sp*3),'left');K.label(g,'A giant raindrop',SX,SY+R+70,eo(sp*3-.6),'center',24);}
      const yIn=SY-120;const xIn=SX-Math.sqrt(R*R-120*120);
      if(step>=1){const p=step===1?eo(sp*1.8):1;g.strokeStyle='rgba(255,250,225,.95)';g.lineWidth=8;g.beginPath();g.moveTo(-414,yIn);g.lineTo(-414+(xIn+414)*p,yIn);g.stroke();K.glow(g,-414,yIn,60,1);if(step===1)K.callout(g,-414,yIn,-300,-330,'Sunbeam through a slit',eo(sp*3),'left');}
      const B=[SX+R*Math.cos(.35),SY+R*Math.sin(.35)];const O=[SX-R*.55,SY+R*.835];
      if(step>=2){const p=step===2?sp:1;g.strokeStyle='rgba(255,250,225,.9)';g.lineWidth=6;g.beginPath();g.moveTo(xIn,yIn);const a1=cl(p*3);g.lineTo(xIn+(B[0]-xIn)*a1,yIn+(B[1]-yIn)*a1);if(p>.33){const a2=cl(p*3-1);g.lineTo(B[0]+(O[0]-B[0])*a2,B[1]+(O[1]-B[1])*a2);}g.stroke();
        if(step===2&&p>.66){const a3=cl(p*3-2);g.beginPath();g.moveTo(O[0],O[1]);g.lineTo(O[0]-260*a3,O[1]+120*a3);g.stroke();}
        if(step===2){K.callout(g,xIn,yIn,-300,-330,'Bends in',eo(sp*3),'left');K.callout(g,B[0],B[1],180,-340,'Reflects',eo(sp*3-1),'left');K.callout(g,O[0],O[1],-320,340,'Bends out',eo(sp*3-2),'left');}}
      if(step>=3){const p=eo(sp*1.6);RB.forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=6;g.globalAlpha=.9;g.beginPath();g.moveTo(O[0],O[1]);const ang=Math.PI*.78+i*.05;g.lineTo(O[0]+Math.cos(ang)*420*p,O[1]+Math.sin(ang)*-1*-200*p+(i-3)*12*p);g.stroke();});g.globalAlpha=1;
        const q=eo(sp*2-.8);RB.forEach((c,i)=>{g.strokeStyle=c;g.globalAlpha=.55*q;g.lineWidth=12;g.beginPath();g.arc(-300,420,250-i*12,Math.PI*1.2,Math.PI*1.8);g.stroke();});g.globalAlpha=1;
        K.label(g,'Each colour bends a little differently',0,-340,eo(sp*3-.4),'center',22);}
    }
  };
})();
