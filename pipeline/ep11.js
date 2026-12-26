const CONFIG={
  episodeNumber:11,
  slug:'blood-circulation',
  inventionName:'Blood Circulation',
  inventionTitle:'Through the lungs',
  inventorName:'Ibn al-Nafis',
  inventorFullName:"'Ala' al-Din Abu al-Hasan 'Ali ibn Abi Hazm al-Qurashi, Ibn al-Nafis",
  inventorArabic:'ابن النفيس',
  century:'13th Century',
  city:'Cairo',
  portrait:{turban:1.05,beard:1},
  hookAncientCaption:'Cairo · 13th century',
  problemTitle:'Invisible pores',
  legacyCities:[
    {name:'Cairo',lon:31.2,lat:30.0,note:'Commentary on the Anatomy, 13th c.',align:'right',dy:36},
    {name:'Padua',lon:11.9,lat:45.4,note:'Colombo, 1559',align:'right',dy:-14},
    {name:'London',lon:-0.1,lat:51.5,note:'Harvey, 1628',align:'left'},
    {name:'Berlin',lon:13.4,lat:52.5,note:'manuscript resurfaces, 1924',align:'left',dy:30}
  ],
  todayLine:'Every heart-lung machine follows this route.',
  endCredit:'Ibn al-Nafis · Cairo · 13th century',
  nextTeaser:'The Rainbow',
  outroLine:'Which invention should be No. 016?',
  shotList:[
    ['Hook','A modern heart monitor with a beating trace morphs into a manuscript page with an ink heart diagram.'],
    ['Person','Medallion. "ابن النفيس", "Ibn al-Nafis", "13th Century • Cairo".'],
    ['Problem','A heart cross-section with dotted "pores" in the wall and an arrow passing through: Galen\'s model.'],
    ['Invention','Stylised heart and lungs. (1) The wall turns solid, pores struck out. (2) Blue flow leaves the right side to the lungs. (3) Air bubbles; flow turns red. (4) Red flow returns to the left side.'],
    ['Legacy','Cairo, Padua (Colombo, 1559), London (Harvey, 1628), Berlin (manuscript found, 1924).'],
    ['End','No. 011, next: The Rainbow.']
  ],
  sources:[
    'John B. West, "Ibn al-Nafis, the pulmonary circulation, and the Islamic Golden Age", Journal of Applied Physiology 105(6), 2008.',
    'Qatar Digital Library (British Library partnership), "Ibn al-Nafis and Pulmonary Transit", with the Commentary manuscript Or. 5596.'
  ],
  accuracyNote:"Ibn al-Nafis described pulmonary circulation, the path through the lungs, not the full body circulation that Harvey showed in 1628. The reel says Europe described the same route later in Padua, and makes no claim of direct influence, which historians debate. The heart drawing is a simplified diagram."
};

const EP=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);const INK='#4a2c14';
  function heart(g,K,s,col){g.save();g.scale(s,s);g.beginPath();g.moveTo(0,-60);g.bezierCurveTo(-40,-140,-200,-120,-200,0);g.bezierCurveTo(-200,110,-60,170,0,240);g.bezierCurveTo(60,170,200,110,200,0);g.bezierCurveTo(200,-120,40,-140,0,-60);g.closePath();
    if(col==='ink'){g.strokeStyle=INK;g.lineWidth=3/s;g.stroke();}else{g.fillStyle=K.radial(g,-60,-20,280,[[0,'#a33a4a'],[.6,'#6B1D2A'],[1,'#3a0c14']]);g.fill();g.strokeStyle='rgba(232,199,102,.5)';g.lineWidth=3/s;g.stroke();}g.restore();}
  function lungs(g,K,a=1){g.save();g.globalAlpha*=a;[-1,1].forEach(sd=>{g.fillStyle=K.radial(g,sd*190,-180,200,[[0,'#E6D3B8'],[1,'#B7987A']]);g.beginPath();g.moveTo(sd*60,-300);g.bezierCurveTo(sd*340,-330,sd*360,-60,sd*250,-40);g.bezierCurveTo(sd*150,-30,sd*80,-150,sd*60,-300);g.fill();
      g.strokeStyle='rgba(107,29,42,.45)';g.lineWidth=2;for(let i=0;i<5;i++){g.beginPath();g.moveTo(sd*90,-250);g.quadraticCurveTo(sd*(150+i*20),-250+i*30,sd*(220+i*15),-200+i*30);g.stroke();}});g.restore();}
  function flow(g,K,pts,p,col,t,n=10){g.save();g.strokeStyle=col;g.lineWidth=14;g.lineCap='round';g.globalAlpha*=.35;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();g.restore();
    const L=[];let tot=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(d);tot+=d;}
    for(let k=0;k<n;k++){let u=((t*.35+k/n)%1)*p;let d=u*tot;let i=0;while(i<L.length-1&&d>L[i]){d-=L[i];i++;}const f=d/L[i];const x=pts[i][0]+(pts[i+1][0]-pts[i][0])*f,y=pts[i][1]+(pts[i+1][1]-pts[i][1])*f;g.fillStyle=col;g.beginPath();g.arc(x,y,9,0,7);g.fill();}}
  return{
    drawModern(g,t,K){K.shadow(g,0,270,250,36,.5);g.fillStyle='#1a1d20';K.rr(g,-250,-200,500,380,30);g.fill();g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=3;g.stroke();g.fillStyle='#071512';K.rr(g,-225,-175,450,290,16);g.fill();
      g.strokeStyle='rgba(60,200,140,.2)';g.lineWidth=1;for(let i=1;i<8;i++){g.beginPath();g.moveTo(-225+i*56,-175);g.lineTo(-225+i*56,115);g.stroke();}
      g.strokeStyle='#4FE3A0';g.lineWidth=5;g.lineJoin='round';g.beginPath();for(let x=-220;x<=220;x+=4){const ph=((x+t*240)%220+220)%220;let y=0;if(ph>100&&ph<110)y=-(ph-100)*12;else if(ph>=110&&ph<120)y=-(120-ph)*12+20*((ph-110)/10);else if(ph>140&&ph<170)y=-Math.sin((ph-140)/30*Math.PI)*22;g.lineTo(x,-20+y);}g.stroke();
      K.text(g,'72',150,90,{font:`700 56px ${K.F.in}`,color:'#4FE3A0',align:'right'});K.text(g,'BPM',210,90,{font:`600 22px ${K.F.in}`,color:'#4FE3A0',align:'right'});
      g.fillStyle='#E05A6A';g.save();g.translate(-170,72);g.scale(.12,.12);heart(g,K,1);g.restore();},
    drawAncient(g,t,K){g.save();g.rotate(-.02);K.parchment(g,-250,-280,500,560,11);g.save();g.translate(-10,40);heart(g,K,.75,'ink');g.restore();K.scribble(g,-210,-235,420,4,30,9,INK,.8);
      g.strokeStyle=INK;g.lineWidth=2.5;g.beginPath();g.moveTo(-10,-5);g.lineTo(-10,200);g.stroke();g.restore();},
    drawProp(g,t,K){const s=1+.08*Math.max(0,Math.sin(t*6));g.save();g.scale(.16*s,.16*s);heart(g,K,1);g.restore();},
    drawProblem(g,lt,K){g.save();g.translate(0,-40);heart(g,K,1.15);
      g.fillStyle='#E6D3B8';g.fillRect(-14,-40,28,280);g.fillStyle='#3a0c14';for(let i=0;i<9;i++){g.beginPath();g.arc(0,-10+i*28,5,0,7);g.fill();}
      const p=(lt*.5)%1;K.arrow(g,-130,120,130,120,1,.9,'#4a8fd0');g.fillStyle='#4a8fd0';g.beginPath();g.arc(-130+p*260,120,10,0,7);g.fill();
      K.text(g,'RIGHT',-110,0,{font:`600 22px ${K.F.in}`,ls:3,color:K.C.ivory});K.text(g,'LEFT',110,0,{font:`600 22px ${K.F.in}`,ls:3,color:K.C.ivory});g.restore();
      const q=.5+.5*Math.sin(lt*2.4);K.text(g,'?',360,-80,{font:`700 160px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*q});
      K.label(g,"Galen: blood seeps through pores",0,310,.95,'center',22);},
    drawInvention(g,step,sp,lt,K){
      g.save();g.translate(0,60);lungs(g,K,1);heart(g,K,.9);
      g.fillStyle='#E6D3B8';g.fillRect(-10,-40,20,250);
      if(step===0){g.fillStyle='#3a0c14';const a=1-eo(sp*2);for(let i=0;i<8;i++){g.globalAlpha=a;g.beginPath();g.arc(0,-10+i*28,5,0,7);g.fill();}g.globalAlpha=1;
        const q=eo(sp*2-.4);g.strokeStyle=K.C.goldL;g.lineWidth=10;g.lineCap='round';g.globalAlpha=q;g.beginPath();g.moveTo(-60,40);g.lineTo(60,160);g.moveTo(60,40);g.lineTo(-60,160);g.stroke();g.globalAlpha=1;
        K.callout(g,0,100,20,-360,'Solid wall · no pores',eo(sp*3),'left');}
      const art=[[-90,60],[-90,-60],[-60,-140],[-180,-200]],ven=[[180,-200],[60,-140],[90,-60],[90,60]];
      if(step>=1){flow(g,K,art,step===1?eo(sp*1.6):1,'#4a8fd0',lt);if(step===1)K.callout(g,-90,-60,-380,-360,'To the lungs',eo(sp*3),'left');}
      if(step>=2){const p=step===2?eo(sp*1.6):1;g.save();g.globalAlpha*=p;for(let i=0;i<14;i++){const ph=(lt*.6+i/14)%1;const sd=i%2?1:-1;g.fillStyle=`rgba(255,255,255,${.6*(1-ph)})`;g.beginPath();g.arc(sd*(140+(i*23)%90),-260+ph*160,5+ph*6,0,7);g.fill();}g.restore();
        if(step===2){[-1,1].forEach(sd=>{g.fillStyle=`rgba(200,40,60,${.4*eo(sp*2)})`;g.beginPath();g.arc(sd*200,-180,60,0,7);g.fill();});K.callout(g,-190,-200,-380,-360,'Mixes with air',eo(sp*3),'left');}}
      if(step>=3){flow(g,K,ven,eo(sp*1.6),'#d23c50',lt);K.callout(g,90,-60,140,-360,'Back to the left side',eo(sp*3),'left');}
      K.text(g,'R',-100,140,{font:`700 34px ${K.F.cz}`,color:K.C.ivory,a:.8});K.text(g,'L',100,140,{font:`700 34px ${K.F.cz}`,color:K.C.ivory,a:.8});
      g.restore();
    }
  };
})();
