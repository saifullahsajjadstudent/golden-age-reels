const CONFIG={
  episodeNumber:15,
  slug:'university',
  inventionName:'The University',
  inventionTitle:'A permanent home for learning',
  inventorName:'Fatima al-Fihri',
  inventorFullName:'Fatima bint Muhammad al-Fihriya al-Qurashiyya',
  inventorArabic:'فاطمة الفهرية',
  century:'9th Century',
  city:'Fez',
  portrait:{veil:true},
  hookAncientCaption:'Fez · 859',
  problemTitle:'Learning on the move',
  legacyCities:[
    {name:'Kairouan',lon:10.1,lat:35.7,note:"her family's home city",align:'left',dy:-14},
    {name:'Fez',lon:-5.0,lat:34.0,note:'al-Qarawiyyin, 859',align:'left',dy:36},
    {name:'Bologna',lon:11.3,lat:44.5,note:'Europe: university, 1088',align:'left',dy:-14},
    {name:'Oxford',lon:-1.3,lat:51.8,note:'teaching by 1096',align:'left'}
  ],
  todayLine:'Still teaching in Fez, eleven centuries on.',
  endCredit:'Fatima al-Fihri · Fez · 859',
  nextTeaser:'You decide',
  outroLine:'Which invention should be No. 016?',
  shotList:[
    ['Hook','A graduation cap with a swinging tassel morphs into a horseshoe-arched doorway with green tiles.'],
    ['Person','Veiled silhouette medallion. "فاطمة الفهرية", "Fatima al-Fihri", "9th Century • Fez".'],
    ['Problem','Small groups of students moving between cities: learning with no permanent home.'],
    ['Invention','(1) The arched building rises. (2) A study circle around a teacher. (3) Library shelves fill with manuscripts. (4) A licence scroll with a seal.'],
    ['Legacy','Kairouan, Fez (859), then later universities at Bologna (1088) and Oxford.'],
    ['End','No. 015, next: you decide. Comment prompt for No. 016.']
  ],
  sources:[
    'Guinness World Records, "Oldest existing, and continually operating educational institution": University of al-Qarawiyyin, Fez, founded 859.',
    'Ibn Abi Zar\', "Rawd al-Qirtas" (14th century chronicle of Fez), the main early source for Fatima al-Fihri and the founding of al-Qarawiyyin.'
  ],
  accuracyNote:"Al-Qarawiyyin was founded as a mosque in 857–859 and later grew into a centre of learning. It became part of Morocco's state university system in 1963. Calling it 'the oldest university' depends on how 'university' is defined, so the voiceover quotes Guinness's wording, 'oldest place of learning'. Some historians treat the details of Fatima's life, which come from a 14th-century chronicle, with caution. Bologna and Oxford appear for comparison only, not as places that learned from Fez."
};

const EP=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);const INK='#4a2c14';
  function arch(g,K,x,y,w,h){g.beginPath();g.moveTo(x-w/2,y+h);g.lineTo(x-w/2,y+w*.35);g.arc(x,y+w*.35,w*.58,Math.PI*.82,Math.PI*2.18);g.lineTo(x+w/2,y+h);g.closePath();}
  function facade(g,K,p,t){const W=620,H=460;g.save();g.beginPath();g.rect(-400,260-H*p,800,H*p+40);g.clip();
    g.fillStyle=K.radial(g,0,0,500,[[0,'#F1E6CF'],[1,'#CDBB96']]);g.fillRect(-W/2,-200,W,460);
    g.fillStyle='#2F7A5A';g.beginPath();g.moveTo(-W/2-30,-200);g.lineTo(0,-300);g.lineTo(W/2+30,-200);g.closePath();g.fill();g.strokeStyle='rgba(0,40,20,.5)';g.lineWidth=3;for(let i=-8;i<=8;i++){g.beginPath();g.moveTo(i*36,-300+Math.abs(i)*12);g.lineTo(i*44,-200);g.stroke();}
    [-200,0,200].forEach((x,i)=>{g.fillStyle=i===1?'#1a1208':'#3a2a1a';arch(g,K,x,-60,i===1?150:110,310);g.fill();g.strokeStyle=K.C.gold;g.lineWidth=5;arch(g,K,x,-60,i===1?170:128,310);g.stroke();});
    g.fillStyle='#1f5a7a';for(let i=0;i<20;i++){g.save();g.translate(-W/2+16+i*31,236);g.rotate(Math.PI/4);g.fillRect(-9,-9,18,18);g.restore();}
    g.restore();}
  return{
    drawModern(g,t,K){K.shadow(g,0,250,240,36,.5);g.fillStyle='#1b1b1f';g.beginPath();g.moveTo(-120,40);g.quadraticCurveTo(0,140,120,40);g.lineTo(120,120);g.quadraticCurveTo(0,200,-120,120);g.closePath();g.fill();
      g.fillStyle='#26262c';g.beginPath();g.moveTo(0,-110);g.lineTo(260,-10);g.lineTo(0,90);g.lineTo(-260,-10);g.closePath();g.fill();g.strokeStyle='rgba(255,255,255,.15)';g.lineWidth=3;g.stroke();
      g.fillStyle=K.C.goldL;g.beginPath();g.arc(0,-10,14,0,7);g.fill();const sw=Math.sin(t*2)*.15;g.save();g.translate(0,-10);g.rotate(sw);g.strokeStyle=K.C.goldL;g.lineWidth=5;g.beginPath();g.moveTo(0,0);g.lineTo(200,30);g.lineTo(200,160);g.stroke();g.fillStyle=K.gold(g,180,150,220,220);K.rr(g,186,150,28,70,8);g.fill();g.restore();},
    drawAncient(g,t,K){g.save();g.scale(.72,.72);g.translate(0,40);facade(g,K,1,t);g.restore();},
    drawProp(g,t,K){g.save();g.scale(.08,.08);arch(g,K,0,-300,300,600);g.fillStyle=K.C.goldL;g.fill();g.restore();},
    drawProblem(g,lt,K){const R=K.rng(9);g.strokeStyle='rgba(217,201,163,.35)';g.lineWidth=3;g.setLineDash([8,10]);g.beginPath();g.moveTo(-380,150);g.quadraticCurveTo(-100,-250,120,60);g.quadraticCurveTo(300,250,380,-150);g.stroke();g.setLineDash([]);
      [[-380,150],[120,60],[380,-150]].forEach(([x,y],i)=>{g.fillStyle=K.C.burg;g.beginPath();g.arc(x,y,14,0,7);g.fill();});
      const ph=(lt*.12)%1;const pts=[[-380,150],[-100,-250],[120,60],[300,250],[380,-150]];const k=ph*2;const seg=Math.min(1,Math.floor(k));const f=k-seg;
      const bx=ph<.5?(-380+(120+380)*(ph*2)):(120+(380-120)*((ph-.5)*2)),by=ph<.5?150-90*Math.sin(ph*2*Math.PI)-(ph*2)*90:60-210*((ph-.5)*2)+60*Math.sin((ph-.5)*2*Math.PI);
      for(let i=0;i<5;i++){g.fillStyle=i?'#D9C9A3':K.C.goldL;g.beginPath();g.arc(bx+(i-2)*22,by+(i%2)*16,i?10:14,0,7);g.fill();}
      const p=.5+.5*Math.sin(lt*2.4);K.text(g,'?',360,140,{font:`700 160px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*p});K.label(g,'Students followed teachers from city to city',0,320,.95,'center',22);},
    drawInvention(g,step,sp,lt,K){
      if(step===0){facade(g,K,eo(sp*1.4),lt);K.label(g,'Fez · 859',0,320,eo(sp*3-.8),'center',26);}
      else if(step===1){g.fillStyle=K.C.burg;K.ell(g,0,60,360,150);g.fill();g.strokeStyle=K.C.gold;g.lineWidth=4;K.ell(g,0,60,340,136);g.stroke();
        g.fillStyle=K.C.goldL;g.beginPath();g.arc(0,-30,34,0,7);g.fill();K.rr(g,-34,0,68,70,20);g.fill();
        for(let i=0;i<10;i++){const a=Math.PI*.15+i/9*Math.PI*.7;const x=Math.cos(a)*280,y=60+Math.sin(a)*110;const v=eo(sp*3-i*.15);g.save();g.globalAlpha*=v;g.fillStyle='#D9C9A3';g.beginPath();g.arc(x,y-30,20,0,7);g.fill();K.rr(g,x-24,y-10,48,46,14);g.fill();g.fillStyle='#EFE4C8';g.fillRect(x-16,y+4,32,18);g.restore();}
        K.label(g,'Law · language · mathematics',0,-200,eo(sp*3-.5),'center',24);}
      else if(step===2){for(let r=0;r<4;r++){g.fillStyle='#5a3a20';g.fillRect(-380,-240+r*140,760,18);
          for(let i=0;i<20;i++){const v=eo(sp*2.5-(r*20+i)/40);if(v<=0)continue;const h=70+((i*13+r*7)%40);const cols=['#6B1D2A','#2F5A4A','#7a5232','#3a4a6a','#8a6a2a'];g.save();g.globalAlpha*=v;g.fillStyle=cols[(i+r)%5];g.fillRect(-370+i*37,-240+r*140-h,30,h);g.fillStyle='rgba(232,199,102,.6)';g.fillRect(-370+i*37,-240+r*140-h+12,30,4);g.restore();}}
        K.label(g,'A library that grew for centuries',0,330,eo(sp*3-.8),'center',24);}
      else{const p=eo(sp*1.6);g.save();g.scale(p,p);K.parchment(g,-260,-220,520,400,23);K.scribble(g,-210,-160,420,6,40,5,INK,.85);
        g.fillStyle='#8a1a20';g.beginPath();g.arc(160,130,52,0,7);g.fill();g.strokeStyle='#5a0a10';g.lineWidth=4;K.star8(g,160,130,30);g.stroke();g.restore();
        K.label(g,'A licence to teach the text',0,300,eo(sp*3-.8),'center',24);}
    }
  };
})();
