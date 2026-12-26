const CONFIG={
  episodeNumber:14,
  slug:'testing-medicines',
  inventionName:'Testing Medicines',
  inventionTitle:'Rules for a fair test',
  inventorName:'Ibn Sina',
  inventorFullName:'Abu Ali al-Husayn ibn Abdallah ibn Sina (Avicenna)',
  inventorArabic:'ابن سينا',
  century:'11th Century',
  city:'Persia',
  portrait:{turban:1.1,beard:1},
  hookAncientCaption:'Persia · 1025',
  problemTitle:'Trusted, not tested',
  legacyCities:[
    {name:'Rayy',lon:51.4,lat:35.6,note:'Canon of Medicine, 1025',align:'right',dy:-14},
    {name:'Toledo',lon:-4.0,lat:39.9,note:'Latin translation, 12th c.',align:'left',dy:36},
    {name:'Montpellier',lon:3.9,lat:43.6,note:'university textbook',align:'left',dy:-40},
    {name:'Padua',lon:11.9,lat:45.4,note:'taught for centuries',align:'left',dy:-14}
  ],
  todayLine:'Clinical trials follow the same logic.',
  endCredit:'Ibn Sina · 1025',
  nextTeaser:'The University',
  outroLine:'Which invention should be No. 016?',
  shotList:[
    ['Hook','A modern pill bottle and capsules morph into a manuscript page beside a brass mortar.'],
    ['Person','Medallion with a herb. "ابن سينا", "Ibn Sina", known as Avicenna, Canon of Medicine, 1025.'],
    ['Problem','Shelves of remedy jars with a question mark: trusted, not tested.'],
    ['Invention','Four of his conditions as visuals. (1) One pure jar, mixed jars struck out. (2) One clear illness. (3) Repeat: three matching ticks. (4) A lion struck out, a human ticked.'],
    ['Legacy','Rayy, Toledo (Gerard of Cremona\'s Latin translation), Montpellier, Padua.'],
    ['End','No. 014, next: The University.']
  ],
  sources:[
    'Mohammad M. Sajadi, Davood Mansouri and Mohamad-Reza Sajadi, "Ibn Sina and the Clinical Trial", Annals of Internal Medicine 150(9), 2009.',
    'Mona Nasser, Aida Tibi and Emilie Savage-Smith, "Ibn Sina\'s Canon of Medicine: 11th century rules for assessing the effects of drugs", Journal of the Royal Society of Medicine (2009).'
  ],
  accuracyNote:"Ibn Sina listed seven conditions for testing drugs. The reel shows four of them, simplified. Calling them 'one of the earliest sets of rules' is hedged deliberately: modern trials with control groups came much later, for example James Lind in 1747. The Canon was begun in Gorgan and continued in Rayy, so the place is given as Persia."
};

const EP=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);const INK='#4a2c14';
  function jar(g,K,x,y,s,col,lbl){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=K.radial(g,-20,-20,90,[[0,'#d8e4e8'],[1,'#6a7d86']]);g.globalAlpha*=.9;g.beginPath();g.moveTo(-50,-60);g.lineTo(50,-60);g.quadraticCurveTo(70,-40,65,40);g.quadraticCurveTo(60,80,0,80);g.quadraticCurveTo(-60,80,-65,40);g.quadraticCurveTo(-70,-40,-50,-60);g.fill();g.globalAlpha=1;
    g.fillStyle=col;g.beginPath();g.moveTo(-58,0);g.quadraticCurveTo(0,10,58,0);g.quadraticCurveTo(60,70,0,76);g.quadraticCurveTo(-60,70,-58,0);g.fill();g.fillStyle='#7a5232';g.fillRect(-40,-84,80,26);if(lbl){g.fillStyle='#EFE4C8';g.fillRect(-36,-30,72,28);}g.restore();}
  function cross(g,x,y,s,a){g.save();g.globalAlpha*=a;g.strokeStyle='#C0392B';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(x-s,y-s);g.lineTo(x+s,y+s);g.moveTo(x+s,y-s);g.lineTo(x-s,y+s);g.stroke();g.restore();}
  function tick(g,x,y,s,a){g.save();g.globalAlpha*=a;g.strokeStyle='#4CAF7A';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(x-s,y);g.lineTo(x-s*.3,y+s*.7);g.lineTo(x+s,y-s*.8);g.stroke();g.restore();}
  function person(g,K,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#D9C9A3';g.beginPath();g.arc(0,-110,40,0,7);g.fill();K.rr(g,-55,-60,110,150,40);g.fill();g.fillRect(-45,80,36,90);g.fillRect(9,80,36,90);g.restore();}
  function lion(g,K,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#C98A3A';K.rr(g,-110,-40,200,90,40);g.fill();g.fillRect(-90,40,26,70);g.fillRect(50,40,26,70);g.fillStyle='#8A5A1A';g.beginPath();g.arc(-110,-50,62,0,7);g.fill();g.fillStyle='#D9A04A';g.beginPath();g.arc(-110,-50,40,0,7);g.fill();g.strokeStyle='#C98A3A';g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(90,-20);g.quadraticCurveTo(140,-60,130,-100);g.stroke();g.restore();}
  return{
    drawModern(g,t,K){K.shadow(g,0,270,250,36,.5);g.fillStyle='#E07A2E';K.rr(g,-130,-170,260,400,30);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.fillRect(-110,-150,40,360);g.fillStyle='#f2f2f2';K.rr(g,-145,-250,290,90,16);g.fill();g.fillStyle='#fff';K.rr(g,-100,-60,200,160,10);g.fill();
      K.text(g,'Rx',0,10,{font:`700 56px ${K.F.pf}`,color:'#333'});K.text(g,'500 mg',0,70,{font:`600 30px ${K.F.in}`,color:'#555'});
      [[200,200,.4],[240,150,-.3],[-210,210,.8]].forEach(([x,y,r])=>{g.save();g.translate(x,y);g.rotate(r);g.fillStyle='#E04A4A';K.rr(g,-50,-20,50,40,20);g.fill();g.fillStyle='#f5f5f5';K.rr(g,0,-20,50,40,20);g.fill();g.restore();});},
    drawAncient(g,t,K){g.save();g.rotate(-.02);K.parchment(g,-270,-270,420,540,17);K.scribble(g,-240,-230,360,13,36,12,INK,.85);g.restore();
      g.fillStyle=K.brass(g,120,0,300,0);g.beginPath();g.moveTo(110,130);g.bezierCurveTo(115,250,170,270,210,270);g.bezierCurveTo(250,270,305,250,310,130);g.closePath();g.fill();g.fillStyle=K.brass(g,110,0,310,0);K.ell(g,210,130,100,24);g.fill();g.fillStyle='#3a2410';K.ell(g,210,134,84,17);g.fill();},
    drawProp(g,t,K){g.save();g.strokeStyle='#4f7d45';g.lineWidth=5;g.beginPath();g.moveTo(0,40);g.quadraticCurveTo(5,0,0,-40);g.stroke();[[-1,-20],[1,-5],[-1,10],[1,25]].forEach(([sd,y])=>{g.fillStyle='#5f8d55';g.beginPath();g.ellipse(sd*14,y,14,7,sd*.6,0,7);g.fill();});g.restore();},
    drawProblem(g,lt,K){g.fillStyle='#5a3a20';[-120,80].forEach(y=>g.fillRect(-380,y,640,22));
      const cols=['#8a5a9a','#5a8a5a','#a0502a','#4a6a9a','#9a8a3a'];for(let i=0;i<5;i++){jar(g,K,-320+i*125,10,.85,cols[i],true);jar(g,K,-320+i*125,-190,.85,cols[(i+2)%5],true);}
      jar(g,K,-260,200,.85,cols[3],true);jar(g,K,-130,200,.85,cols[1],true);
      const p=.5+.5*Math.sin(lt*2.4);K.text(g,'?',360,60,{font:`700 160px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*p});K.label(g,'Trusted by reputation, not tested',0,320,.95,'center',22);},
    drawInvention(g,step,sp,lt,K){
      K.text(g,`RULE ${['ONE','TWO','THREE','FOUR'][step]}`,0,-310,{font:`700 34px ${K.F.cz}`,color:K.C.goldL,ls:8,a:eo(sp*3)});
      if(step===0){jar(g,K,-200,0,1.4,'#5a8a5a',true);const a=eo(sp*2.5-.3);g.save();g.globalAlpha*=a;jar(g,K,160,0,1.1,'#8a5a9a',true);jar(g,K,260,40,1,'#a0502a',true);jar(g,K,210,-60,.9,'#4a6a9a',true);g.restore();
        tick(g,-200,220,50,eo(sp*2.5-.6));cross(g,210,200,60,eo(sp*2.5-1));K.label(g,'Pure',-200,300,eo(sp*3),'center',26);K.label(g,'Mixed',210,300,eo(sp*3-.6),'center',26);}
      else if(step===1){const a=eo(sp*2);g.save();g.globalAlpha*=a;g.strokeStyle=K.C.goldL;g.lineWidth=6;[160,110,60].forEach(r=>{g.beginPath();g.arc(0,0,r,0,7);g.stroke();});g.fillStyle=K.C.burg;g.beginPath();g.arc(0,0,40,0,7);g.fill();g.restore();
        K.arrow(g,-360,-200,-60,-30,eo(sp*2-.4),1);K.label(g,'One clear illness',0,260,eo(sp*3-.6),'center',26);}
      else if(step===2){for(let i=0;i<3;i++){const a=eo(sp*3-i*.5);const x=-260+i*260;g.save();g.globalAlpha*=a;K.parchment(g,x-100,-160,200,260,i+3);g.restore();K.text(g,`Trial ${i+1}`,x,-100,{font:`600 30px ${K.F.in}`,color:K.C.burg,a});tick(g,x,0,50,a);}
        K.label(g,'Same result, again and again',0,240,eo(sp*3-1.4),'center',26);}
      else{lion(g,K,-200,40,1.1);person(g,K,220,40,1.2);cross(g,-210,0,90,eo(sp*2.5-.4));tick(g,220,-170,60,eo(sp*2.5-.9));
        K.label(g,'A lion is not a human',-200,280,eo(sp*3-.6),'center',24);K.label(g,'Test on people',220,280,eo(sp*3-1),'center',24);}
    }
  };
})();
