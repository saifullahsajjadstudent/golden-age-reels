const CONFIG={
  episodeNumber:6,
  slug:'water-pump',
  inventionName:'The Water Pump',
  inventionTitle:'Spinning into pumping',
  inventorName:'Al-Jazari',
  inventorFullName:"Badi' al-Zaman Abu al-'Izz Isma'il ibn al-Razzaz al-Jazari",
  inventorArabic:'بديع الزمان الجزري',
  century:'Early 13th Century',
  city:'Diyarbakır',
  portrait:{turban:1.1,beard:1.1},
  hookAncientCaption:'Diyarbakır · 1206',
  problemTitle:'Water, one bucket at a time',
  legacyCities:[
    {name:'Diyarbakır',lon:40.2,lat:37.9,note:'Book of Ingenious Devices, 1206',align:'left',dy:36},
    {name:'Istanbul',lon:29.0,lat:41.0,note:'Topkapı manuscript copy',align:'right',dy:-14},
    {name:'Oxford',lon:-1.3,lat:51.8,note:'Bodleian copy · Hill translation, 1974',align:'left'}
  ],
  todayLine:'Pistons and cranks drive car engines and pumps.',
  endCredit:'Al-Jazari · Diyarbakır · 1206',
  nextTeaser:'Paper Mills',
  outroLine:'Which invention should be No. 011?',
  shotList:[
    ['Hook','A modern engine piston and crank morphs into an ink drawing from al-Jazari\'s manuscript.'],
    ['Person','Medallion with a small gear. "بديع الزمان الجزري", "Al-Jazari", "Early 13th Century • Diyarbakır".'],
    ['Problem','A shaduf bucket-lever over a river: water lifted one bucket at a time.'],
    ['Invention','One animated machine. (1) The water wheel turns. (2) Gears turn a disc with an off-centre pin. (3) The pin swings a slot-rod. (4) Twin pistons alternate, valves flap and water rises up the delivery pipe.'],
    ['Legacy','Diyarbakır, Istanbul (Topkapı copy), Oxford (Bodleian copy, Donald Hill\'s 1974 translation). A "Today" card shows the engine.'],
    ['End','No. 006, next: Paper Mills.']
  ],
  sources:[
    'Donald R. Hill (trans.), "The Book of Knowledge of Ingenious Mechanical Devices" by Ibn al-Razzaz al-Jazari (Reidel, Dordrecht, 1974).',
    'Bibliotheca Alexandrina, "Back to History: Al-Jazari\'s Water Pump" (History of Science Museum leaflet), on the fifth water-raising machine.'
  ],
  accuracyNote:"Cranks existed before al-Jazari: the Roman Hierapolis sawmill and the Banu Musa's 9th-century devices both had them. The reel credits him only with the double-acting twin-piston suction pump, with suction pipes and valves, driven by a water wheel through a slot-rod. The Istanbul stop refers to the Topkapı manuscript tradition, so the exact copy needs verification."
};

const EP=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);
  const INK='#4a2c14';
  function engine(g,K,t){
    K.shadow(g,0,280,250,40,.5);
    const ang=t*4;const r=70,L=200;const cx=0,cy=150;
    const px=cx+Math.cos(ang)*r,py=cy+Math.sin(ang)*r;const pistY=cy-Math.sqrt(L*L-px*px)+Math.sin(ang)*r*0-0;const pY=py-Math.sqrt(Math.max(0,L*L-px*px));
    g.fillStyle=K.steel(g,-150,0,150,0);K.rr(g,-150,-270,300,330,18);g.fill();
    g.fillStyle='#1b1d20';g.fillRect(-110,-250,220,300);
    g.fillStyle=K.radial(g,0,pY-30,160,[[0,'#d9dee3'],[1,'#6b747d']]);K.rr(g,-104,pY-110,208,110,10);g.fill();
    g.strokeStyle='rgba(40,40,40,.6)';g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-104,pY-95+i*14);g.lineTo(104,pY-95+i*14);g.stroke();}
    g.strokeStyle=K.steel(g,-20,0,20,0);g.lineWidth=26;g.lineCap='round';g.beginPath();g.moveTo(0,pY-40);g.lineTo(px,py);g.stroke();
    g.fillStyle=K.radial(g,cx-20,cy-20,130,[[0,'#c9ced3'],[1,'#4a5158']]);g.beginPath();g.arc(cx,cy,110,0,7);g.fill();
    g.fillStyle='#2c3036';g.beginPath();g.arc(px,py,22,0,7);g.fill();g.fillStyle='#8a939b';g.beginPath();g.arc(cx,cy,24,0,7);g.fill();
    K.glow(g,0,-250,120,.5+.5*Math.max(0,Math.sin(ang+Math.PI/2)),'255,170,80');
  }
  function machine(g,K,t,step,sp,ink){
    const col=ink||null;const ws=t*1.1;
    const W0=[-300,40],WR=150;
    if(!ink){g.fillStyle='rgba(60,120,140,.55)';g.fillRect(-460,170,920,200);g.fillStyle='rgba(140,200,220,.25)';for(let i=0;i<6;i++){g.fillRect(-460+((t*80+i*170)%920),190+i*25,60,4);}}
    // water wheel
    g.save();g.translate(W0[0],W0[1]);g.rotate(ws);
    g.strokeStyle=ink||'#7a5232';g.lineWidth=ink?2.5:12;g.beginPath();g.arc(0,0,WR,0,7);g.stroke();g.beginPath();g.arc(0,0,WR*.3,0,7);g.stroke();
    for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.lineWidth=ink?2:7;g.beginPath();g.moveTo(Math.cos(a)*WR*.3,Math.sin(a)*WR*.3);g.lineTo(Math.cos(a)*WR,Math.sin(a)*WR);g.stroke();g.save();g.rotate(a);if(ink){g.strokeRect(WR-4,-14,40,28);}else{g.fillStyle='#5a3a20';g.fillRect(WR-4,-14,40,28);}g.restore();}
    g.restore();
    // gear train
    const G1=[-130,-80];const gr=(x,y,R,n,rot,hl)=>{g.save();g.translate(x,y);g.rotate(rot);g.beginPath();for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2;const rr=i%2?R:R+12;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}g.closePath();if(ink){g.strokeStyle=ink;g.lineWidth=2.5;g.stroke();}else{g.fillStyle=K.brass(g,-R,-R,R,R);g.fill();if(hl){g.strokeStyle=K.C.goldL;g.lineWidth=4;g.stroke();}}g.fillStyle=ink?'transparent':'#3a2a12';g.beginPath();g.arc(0,0,R*.25,0,7);g.fill();g.restore();};
    g.strokeStyle=ink||'#5a3a20';g.lineWidth=ink?2.5:10;g.beginPath();g.moveTo(W0[0],W0[1]);g.lineTo(G1[0],G1[1]);g.stroke();
    gr(G1[0],G1[1],60,12,ws,step===1);
    const D=[20,-80],DR=70;const da=-ws*1.2;gr(D[0],D[1],DR,14,da,step===1);
    const pin=[D[0]+Math.cos(da)*DR*.75,D[1]+Math.sin(da)*DR*.75];
    if(!ink){g.fillStyle='#F6E3A0';g.beginPath();g.arc(pin[0],pin[1],10,0,7);g.fill();if(step===1||step===2)K.glow(g,pin[0],pin[1],50,1);}
    // slot rod pivot above, swinging
    const PV=[20,-300];const rodA=Math.atan2(pin[1]-PV[1],pin[0]-PV[0]);const RL=420;
    g.save();g.translate(PV[0],PV[1]);g.rotate(rodA);if(ink){g.strokeStyle=ink;g.lineWidth=2.5;g.strokeRect(0,-10,RL,20);}else{g.fillStyle=K.brass(g,0,-12,0,12);K.rr(g,0,-11,RL,22,8);g.fill();g.fillStyle='#2a1a08';K.rr(g,150,-4,230,8,4);g.fill();if(step===2){g.strokeStyle=K.C.goldL;g.lineWidth=4;K.rr(g,0,-11,RL,22,8);g.stroke();}}g.restore();
    const tip=[PV[0]+Math.cos(rodA)*RL*.55,PV[1]+Math.sin(rodA)*RL*.55];
    // pistons left/right horizontal cylinders at y=-20? use offsets from rod x
    const off=tip[0]-PV[0];
    [[-1,250],[1,250]].forEach(([sd],i)=>{const cx=170+i*0;});
    const cyl=(x,y,dir,pp,lab)=>{if(ink){g.strokeStyle=ink;g.lineWidth=2.5;g.strokeRect(x,y-26,140,52);return;}
      g.fillStyle=K.brass(g,0,y-30,0,y+30);K.rr(g,x,y-30,140,60,10);g.fill();g.fillStyle='rgba(30,20,8,.5)';g.fillRect(x+8,y-20,124,40);
      const pX=x+20+pp*80;g.fillStyle=K.steel(g,0,y-20,0,y+20);g.fillRect(pX,y-20,20,40);
      g.fillStyle='rgba(120,190,220,.75)';const fill=dir>0?(1-pp):pp;g.fillRect(dir>0?pX+20:x+8,y-18,dir>0?(x+132-pX-20):(pX-x-8),36*Math.min(1,.4+fill));};
    const pp=.5+off/260;const cY=-20;
    cyl(160,cY,1,cl(pp),0);cyl(160,cY+130,1,cl(1-pp),1);
    if(!ink){g.strokeStyle=K.steel(g,0,0,0,10);g.lineWidth=8;g.beginPath();g.moveTo(tip[0],tip[1]);g.lineTo(180+cl(pp)*80,cY);g.moveTo(tip[0],tip[1]);g.lineTo(180+cl(1-pp)*80,cY+130);g.stroke();
      // pipes
      g.strokeStyle='#6b4a1c';g.lineWidth=14;g.beginPath();g.moveTo(300,cY);g.lineTo(380,cY);g.lineTo(380,-330);g.moveTo(300,cY+130);g.lineTo(380,cY+130);g.lineTo(380,cY);g.stroke();
      g.beginPath();g.moveTo(330,cY+20);g.lineTo(330,300);g.moveTo(330,cY+150);g.lineTo(330,300);g.stroke();
      if(step===3){const f=(t*1.5)%1;for(let k=0;k<6;k++){const yy=-330+((f+k/6)%1)*300;g.fillStyle='rgba(150,210,235,.9)';g.beginPath();g.arc(380,cY-yy+cY-30>0?0:yy,0,0,0);g.fill();}
        g.fillStyle='rgba(150,210,235,.85)';for(let k=0;k<8;k++){const yy=cY-((t*220+k*40)%340);g.beginPath();g.arc(380,yy,6,0,7);g.fill();}
        g.save();g.fillStyle=`rgba(150,210,235,${.5+.4*Math.sin(t*8)})`;g.beginPath();g.ellipse(380,-340,40,14,0,0,7);g.fill();g.restore();
        [[300,cY],[300,cY+130]].forEach(([x,y],i)=>{const open=i?pp>.5:pp<.5;g.save();g.translate(x+6,y);g.rotate(open?-.6:0);g.fillStyle=K.C.goldL;g.fillRect(0,-3,26,6);g.restore();});}}
  }
  return{
    drawModern(g,t,K){engine(g,K,t);},
    drawAncient(g,t,K){g.save();g.rotate(-.02);K.parchment(g,-270,-270,540,540,14);g.save();g.translate(-30,20);g.scale(.55,.55);machine(g,K,0,-1,0,INK);g.restore();K.scribble(g,-230,-230,460,2,30,5,INK,.8);g.restore();},
    drawProp(g,t,K){g.save();g.rotate(t*.8);g.beginPath();for(let i=0;i<20;i++){const a=i/20*Math.PI*2;const r=i%2?28:36;g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.closePath();g.fillStyle=K.brass(g,-36,-36,36,36);g.fill();g.fillStyle='#3a2a12';g.beginPath();g.arc(0,0,9,0,7);g.fill();g.restore();},
    drawProblem(g,lt,K){
      g.fillStyle='rgba(60,120,140,.5)';g.fillRect(-460,170,920,200);
      g.fillStyle='rgba(217,201,163,.15)';g.beginPath();g.moveTo(-460,170);g.lineTo(-100,170);g.lineTo(-60,120);g.lineTo(460,120);g.lineTo(460,330);g.lineTo(-460,330);g.globalAlpha=.0;g.fill();g.globalAlpha=1;
      g.fillStyle='#7a5a3a';g.fillRect(40,-60,26,240);
      const a=-.35+Math.sin(lt*1.5)*.35;g.save();g.translate(53,-60);g.rotate(a);g.strokeStyle='#8a6a3a';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(-330,0);g.lineTo(200,0);g.stroke();
      g.fillStyle='#5a4a3a';g.beginPath();g.arc(190,10,38,0,7);g.fill();
      g.strokeStyle='#5a4a3a';g.lineWidth=3;g.beginPath();g.moveTo(-320,0);g.lineTo(-320,140);g.stroke();g.restore();
      const bx=53+Math.cos(a)*-320,by=-60+Math.sin(a)*-320+140;
      g.fillStyle=K.radial(g,bx-8,by,40,[[0,'#a87a4a'],[1,'#5a3a1a']]);g.beginPath();g.moveTo(bx-30,by);g.lineTo(bx+30,by);g.lineTo(bx+22,by+50);g.lineTo(bx-22,by+50);g.closePath();g.fill();
      g.fillStyle='rgba(150,210,235,.8)';if(by<150){g.beginPath();g.arc(bx,by+56,5,0,7);g.fill();}
      const p=.5+.5*Math.sin(lt*2.4);K.text(g,'?',340,-120,{font:`700 160px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*p});
      K.label(g,'Shaduf: one bucket at a time',0,300,.95,'center',24);
    },
    drawInvention(g,step,sp,lt,K){
      g.save();g.scale(.92,.92);machine(g,K,lt,step,sp);g.restore();
      const L=[['Water wheel',-276,-170,-380,-320,'left'],['Gears + off-centre pin',18,-74,-100,-340,'left'],['Slot-rod',90,-200,160,-350,'left'],['Twin pistons',190,40,140,330,'left']][step];
      K.callout(g,L[1],L[2],L[3],L[4],L[0],eo(sp*3),L[5]);
    }
  };
})();
