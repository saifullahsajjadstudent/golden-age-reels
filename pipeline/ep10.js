const CONFIG={
  episodeNumber:10,
  slug:'distillation',
  inventionName:'Distillation',
  inventionTitle:'The alembic, step by step',
  inventorName:'Al-Razi',
  inventorFullName:'Abu Bakr Muhammad ibn Zakariya al-Razi',
  inventorArabic:'أبو بكر محمد بن زكريا الرازي',
  century:'10th Century',
  city:'Rayy',
  portrait:{turban:1,beard:1.15},
  hookAncientCaption:'Rayy · c. 900',
  problemTitle:'Secret recipes',
  legacyCities:[
    {name:'Rayy',lon:51.4,lat:35.6,note:'Book of Secrets, c. 900',align:'right',dy:-14},
    {name:'Baghdad',lon:44.4,lat:33.3,note:'hospital and lab',align:'right',dy:36},
    {name:'Toledo',lon:-4.0,lat:39.9,note:'Latin translations, 12th c.',align:'left',dy:34},
    {name:'Salerno',lon:14.8,lat:40.7,note:'medical school, 12th c.',align:'left',dy:-14}
  ],
  todayLine:'Perfume, medicine, pure water and fuel.',
  endCredit:'Al-Razi · Rayy · c. 900',
  nextTeaser:'You decide',
  outroLine:'Which invention should be No. 011?',
  shotList:[
    ['Hook','A glass perfume bottle with a gold cap morphs into a glass alembic over a small furnace.'],
    ['Person','Medallion with a flask. "أبو بكر محمد بن زكريا الرازي", "Al-Razi", "10th Century • Rayy".'],
    ['Problem','A manuscript page of cryptic alchemical symbols with a question mark.'],
    ['Invention','One glass apparatus. (1) The flame heats the lower flask and it bubbles. (2) Vapour rises into the alembic head. (3) Droplets bead on the cool glass. (4) Drops run down the spout and the receiver fills.'],
    ['Legacy','Rayy, Baghdad, Toledo (Latin translations), Salerno (medical school, early distillation recipes).'],
    ['End','No. 010, next: you decide. Comment prompt for No. 011.']
  ],
  sources:[
    'Science History Institute, "Al-Kimiya: Notes on Arabic Alchemy", Distillations magazine (2007), on al-Razi and the Jabirian corpus.',
    'R. J. Forbes, "A Short History of the Art of Distillation" (Brill, 1948; repr. 1970).'
  ],
  accuracyNote:"Distillation and the alembic existed before Islam: Alexandrian alchemists such as Zosimos drew stills. The reel credits al-Razi with setting out the apparatus and procedures systematically in his Kitab al-Asrar (Book of Secrets). It's phrased as 'set it out step by step', not 'invented'. The word alembic comes from Arabic al-anbiq, which itself comes from Greek ambix."
};

const EP=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);const INK='#4a2c14';
  const glassF='rgba(200,232,240,.14)',glassS='rgba(225,245,250,.75)';
  function rig(g,K,t,o){
    const CX=-180,CY=90,R=120;
    g.fillStyle='#5a3424';K.rr(g,CX-150,CY+100,300,150,10);g.fill();g.strokeStyle='rgba(30,12,6,.5)';g.lineWidth=3;for(let r=0;r<4;r++){g.beginPath();g.moveTo(CX-150,CY+100+r*37);g.lineTo(CX+150,CY+100+r*37);g.stroke();for(let c=0;c<5;c++){const x=CX-150+c*60+(r%2)*30;g.beginPath();g.moveTo(x,CY+100+r*37);g.lineTo(x,CY+137+r*37);g.stroke();}}
    g.fillStyle='#1a0c06';K.rr(g,CX-70,CY+130,140,90,10);g.fill();
    if(o.flame)for(let i=-1;i<=1;i++)K.flame(g,CX+i*36,CY+200,34,t+i,o.flame);K.glow(g,CX,CY+150,160,.5*(o.flame||0),'255,150,60');
    const lq=o.level??.45;g.save();g.beginPath();g.arc(CX,CY,R,0,7);g.clip();const ly=CY+R-lq*2*R;const lg=g.createLinearGradient(0,ly,0,CY+R);lg.addColorStop(0,'rgba(214,120,150,.85)');lg.addColorStop(1,'rgba(150,50,80,.9)');g.fillStyle=lg;g.fillRect(CX-R,ly,2*R,2*R);
    if(o.bubble){g.fillStyle='rgba(255,230,240,.7)';for(let i=0;i<14;i++){const ph=(t*1.4+i*.13)%1;g.beginPath();g.arc(CX-80+((i*53)%160),CY+R-ph*(CY+R-ly),3+((i*7)%5),0,7);g.globalAlpha=o.bubble*(1-ph);g.fill();}g.globalAlpha=1;}g.restore();
    g.fillStyle=glassF;g.strokeStyle=glassS;g.lineWidth=4;g.beginPath();g.arc(CX,CY,R,0,7);g.fill();g.stroke();
    g.fillRect(CX-28,CY-R-90,56,90);g.strokeRect(CX-28,CY-R-90,56,90);
    const HX=CX,HY=CY-R-150;g.beginPath();g.ellipse(HX,HY,120,80,0,Math.PI,0);g.lineTo(HX+120,HY+20);g.quadraticCurveTo(HX,HY+50,HX-120,HY+20);g.closePath();g.fill();g.stroke();
    g.beginPath();g.moveTo(HX+105,HY+10);g.lineTo(380,HY+170);g.lineTo(372,HY+184);g.lineTo(HX+100,HY+34);g.closePath();g.fill();g.stroke();
    const RX=380,RY=CY+40,RR=100;const fl=o.fill??0;g.save();g.beginPath();g.arc(RX,RY,RR,0,7);g.clip();g.fillStyle='rgba(235,245,255,.55)';g.fillRect(RX-RR,RY+RR-fl*1.4*RR,2*RR,2*RR);g.restore();
    g.fillStyle=glassF;g.beginPath();g.arc(RX,RY,RR,0,7);g.fill();g.stroke();g.fillRect(RX-24,RY-RR-40,48,44);g.strokeRect(RX-24,RY-RR-40,48,44);
    if(o.vapour){g.save();g.globalAlpha*=o.vapour;for(let i=0;i<10;i++){const ph=(t*.5+i/10)%1;const x=CX+Math.sin(t*2+i)*30,y=CY-ph*(R+170);g.fillStyle=`rgba(255,255,255,${.25*(1-ph)})`;g.beginPath();g.arc(x,y,24+ph*30,0,7);g.fill();}g.restore();}
    if(o.drops){g.fillStyle='rgba(230,245,255,.95)';const R2=K.rng(5);for(let i=0;i<16;i++){const a=Math.PI+.25+R2()*2.6;const x=HX+Math.cos(a)*112,y=HY+Math.sin(a)*72+10;g.globalAlpha=o.drops*cl(Math.sin(t*2+i)*.5+.7);g.beginPath();g.ellipse(x,y,5,7,0,0,7);g.fill();}g.globalAlpha=1;}
    if(o.flow){g.fillStyle='rgba(230,245,255,.95)';for(let i=0;i<6;i++){const ph=(t*1.2+i/6)%1;const x=HX+110+ph*(380-HX-110),y=HY+20+ph*155;g.beginPath();g.ellipse(x,y,6,8,0,0,7);g.globalAlpha=o.flow;g.fill();}const dy=(t*2)%1;g.beginPath();g.ellipse(376,HY+184+dy*(RY-RR-40-HY-184+60),6,9,0,0,7);g.fill();g.globalAlpha=1;}
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=5;g.beginPath();g.arc(CX,CY,R-14,Math.PI*1.1,Math.PI*1.45);g.stroke();g.beginPath();g.arc(RX,RY,RR-12,Math.PI*1.1,Math.PI*1.45);g.stroke();
  }
  return{
    drawModern(g,t,K){K.shadow(g,0,270,200,34,.5);
      g.fillStyle='rgba(240,190,90,.55)';g.beginPath();g.moveTo(-170,-40);g.lineTo(170,-40);g.lineTo(190,250);g.lineTo(-190,250);g.closePath();g.fill();
      g.strokeStyle='rgba(255,245,220,.8)';g.lineWidth=4;g.stroke();g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.moveTo(-150,-20);g.lineTo(-100,-20);g.lineTo(-130,230);g.lineTo(-170,230);g.closePath();g.fill();
      g.fillStyle=K.gold(g,-60,-170,60,-40);K.rr(g,-70,-160,140,120,14);g.fill();g.fillStyle=K.gold(g,-40,-60,40,-40);g.fillRect(-50,-60,100,22);
      K.text(g,'EAU',0,120,{font:`600 44px ${K.F.cz}`,color:'rgba(90,50,10,.8)',ls:8});},
    drawAncient(g,t,K){g.save();g.scale(.62,.62);g.translate(-40,60);rig(g,K,t,{flame:1,bubble:.6,vapour:.6,drops:.6,flow:.8,fill:.35});g.restore();},
    drawProp(g,t,K){g.save();g.scale(.3,.3);g.fillStyle='rgba(214,120,150,.85)';g.beginPath();g.arc(0,20,80,0,Math.PI);g.fill();g.strokeStyle='rgba(225,245,250,.9)';g.lineWidth=8;g.beginPath();g.arc(0,20,80,0,7);g.stroke();g.strokeRect(-20,-100,40,62);g.restore();},
    drawProblem(g,lt,K){K.parchment(g,-280,-280,560,540,15);
      g.strokeStyle=INK;g.lineWidth=4;const sym=[(x,y)=>{g.beginPath();g.arc(x,y,24,0,7);g.stroke();g.beginPath();g.arc(x,y,4,0,7);g.stroke();},(x,y)=>{g.beginPath();g.moveTo(x,y-26);g.lineTo(x+26,y+20);g.lineTo(x-26,y+20);g.closePath();g.stroke();},(x,y)=>{g.beginPath();g.moveTo(x,y+26);g.lineTo(x+26,y-20);g.lineTo(x-26,y-20);g.closePath();g.stroke();},(x,y)=>{g.beginPath();g.arc(x,y,24,Math.PI*.35,Math.PI*1.65);g.stroke();},(x,y)=>{g.beginPath();g.arc(x,y-12,14,0,7);g.moveTo(x,y+2);g.lineTo(x,y+30);g.moveTo(x-12,y+16);g.lineTo(x+12,y+16);g.stroke();}];
      for(let r=0;r<4;r++){for(let c=0;c<5;c++)sym[(r*2+c)%5](-200+c*100,-180+r*110);}
      K.scribble(g,-230,250-30,460,1,30,3,INK,.7);
      const p=.5+.5*Math.sin(lt*2.4);K.text(g,'?',360,60,{font:`700 160px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*p});
      K.label(g,'Vague, secretive recipes',0,305,.95,'center',22);},
    drawInvention(g,step,sp,lt,K){
      const o={flame:1,bubble:step>=0?.9:0,vapour:step>=1?(step===1?eo(sp*2):1):0,drops:step>=2?(step===2?eo(sp*2):1):0,flow:step>=3?eo(sp*2):0,fill:step>=3?.1+.4*eo(sp*1.2):.08,level:step>=3?.45-.12*eo(sp):.45};
      g.save();g.scale(.92,.92);g.translate(-20,40);rig(g,K,lt,o);g.restore();
      const L=[[-185,110,-380,-330,'Cucurbit (flask)'],[-185,-130,20,-340,'Alembic head · al-anbiq'],[-120,-160,40,-340,'Cools · condenses'],[330,60,170,330,'Receiver']][step];
      K.callout(g,L[0],L[1],L[2],L[3],L[4],eo(sp*3),'left');
    }
  };
})();
