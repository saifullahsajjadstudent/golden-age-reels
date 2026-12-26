const CONFIG={
  episodeNumber:9,
  slug:'world-map',
  inventionName:'The World Map',
  inventionTitle:'The Book of Roger',
  inventorName:'Al-Idrisi',
  inventorFullName:'Abu Abdallah Muhammad al-Sharif al-Idrisi',
  inventorArabic:'الشريف الإدريسي',
  century:'12th Century',
  city:'Palermo',
  portrait:{turban:1.05,beard:1},
  hookAncientCaption:'Palermo · 1154',
  problemTitle:'Maps as symbols',
  legacyCities:[
    {name:'Palermo',lon:13.4,lat:38.1,note:'atlas + silver map, 1154',align:'left',dy:36},
    {name:'Paris',lon:2.35,lat:48.85,note:'oldest surviving copy (BnF)',align:'left',dy:-10},
    {name:'Oxford',lon:-1.3,lat:51.8,note:'Bodleian copies',align:'left'}
  ],
  todayLine:'Maps built from many cross-checked sources.',
  endCredit:'Al-Idrisi · Palermo · 1154',
  nextTeaser:'Distillation',
  outroLine:'Which invention should be No. 011?',
  shotList:[
    ['Hook','A modern globe on a stand morphs into a silver disc engraved with a south-up map.'],
    ['Person','Medallion with a compass rose. "الشريف الإدريسي", "Al-Idrisi", "12th Century • Palermo".'],
    ['Problem','A symbolic T-O world map on parchment: Asia, Europe and Africa as blocks.'],
    ['Invention','(1) Travellers\' routes stream into Palermo. (2) Reports cross-checked, contradictions struck out. (3) A grid of climate bands and sections draws over the map. (4) The map flips south-up and becomes the silver disc.'],
    ['Legacy','Palermo, Paris (oldest surviving copy), Oxford (Bodleian copies).'],
    ['End','No. 009, next: Distillation.']
  ],
  sources:[
    'Library of Congress, Geography and Map Division blog, "The Islamic World Map of 1154" (2021), on al-Idrisi\'s 70 sectional maps and south-up orientation.',
    'J. B. Harley and D. Woodward (eds.), "The History of Cartography, Vol. 2.1: Cartography in the Traditional Islamic and South Asian Societies" (University of Chicago Press, 1992), chapter on al-Idrisi.'
  ],
  accuracyNote:"The 70 sectional maps and the silver planisphere (now lost) are documented. The climate bands follow the Ptolemaic seven climates. The grid drawn in the reel is schematic, not a copy of his layout. 'One of the most detailed of its age' is deliberately hedged."
};

const EP=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);const INK='#4a2c14';
  const mx=lon=>(lon+12)*920/74-460,my=lat=>(56-lat)*746/48-373;
  function disc(g,K,R,rot,t){
    g.fillStyle=K.radial(g,-R*.3,-R*.3,R*1.3,[[0,'#F4F6F8'],[.5,'#B8C0C8'],[1,'#5f6870']]);g.beginPath();g.arc(0,0,R,0,7);g.fill();
    g.save();g.beginPath();g.arc(0,0,R*.9,0,7);g.clip();g.rotate(rot);g.filter='grayscale(1) contrast(1.25) brightness(1.05)';g.globalAlpha*=.75;g.drawImage(MAP,-R*1.05,-R*.85,R*2.1,R*1.7);g.filter='none';g.restore();
    g.strokeStyle='rgba(60,66,72,.7)';g.lineWidth=2;g.beginPath();g.arc(0,0,R*.9,0,7);g.stroke();g.lineWidth=1;for(let i=0;i<72;i++){const a=i/72*Math.PI*2;g.beginPath();g.moveTo(Math.cos(a)*R*.9,Math.sin(a)*R*.9);g.lineTo(Math.cos(a)*R*.97,Math.sin(a)*R*.97);g.stroke();}
    g.save();g.globalCompositeOperation='lighter';g.fillStyle=K.radial(g,-R*.4+Math.sin(t)*R*.2,-R*.4,R*.8,[[0,'rgba(255,255,255,.25)'],[1,'rgba(255,255,255,0)']]);g.beginPath();g.arc(0,0,R,0,7);g.fill();g.restore();
  }
  return{
    drawModern(g,t,K){K.shadow(g,0,285,200,30,.5);
      g.fillStyle=K.brass(g,-120,250,120,290);K.rr(g,-130,250,260,36,12);g.fill();g.fillStyle=K.brass(g,-15,180,15,260);g.fillRect(-15,190,30,70);
      g.strokeStyle=K.brass(g,-230,-230,230,230);g.lineWidth=12;g.beginPath();g.arc(0,-20,232,-Math.PI*.75,Math.PI*.45);g.stroke();
      g.save();g.beginPath();g.arc(0,-20,210,0,7);g.clip();g.fillStyle='#2b6c9a';g.fillRect(-210,-230,420,420);
      g.drawImage(MAP,-300+Math.sin(t*.6)*45,-230,560,454);g.fillStyle='rgba(40,110,150,.22)';g.fillRect(-210,-230,420,420);g.fillStyle=K.radial(g,-80,-100,320,[[0,'rgba(255,255,255,.25)'],[.6,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.55)']]);g.fillRect(-210,-230,420,420);g.restore();},
    drawAncient(g,t,K){K.shadow(g,0,270,260,40,.55);disc(g,K,250,Math.PI,t);},
    drawProp(g,t,K){g.save();g.rotate(t*.3);g.fillStyle=K.gold(g,-40,-40,40,40);for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(0,-40);g.lineTo(9,0);g.lineTo(-9,0);g.closePath();g.fill();}g.restore();},
    drawProblem(g,lt,K){K.parchment(g,-280,-280,560,540,8);
      g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.arc(0,0,210,0,7);g.stroke();g.beginPath();g.moveTo(-210,0);g.lineTo(210,0);g.moveTo(0,0);g.lineTo(0,210);g.stroke();
      K.text(g,'ASIA',0,-80,{font:`italic 600 44px ${K.F.cg}`,color:INK});K.text(g,'EUROPE',-105,110,{font:`italic 600 34px ${K.F.cg}`,color:INK});K.text(g,'AFRICA',105,110,{font:`italic 600 34px ${K.F.cg}`,color:INK});
      const p=.5+.5*Math.sin(lt*2.4);K.text(g,'?',360,60,{font:`700 160px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*p});
      K.label(g,'Symbolic maps, little real detail',0,305,.95,'center',22);},
    drawInvention(g,step,sp,lt,K){
      const PX=mx(13.4),PY=my(38.1);
      if(step<3){g.save();g.globalAlpha*=.9;g.drawImage(MAP,-460,-373);g.restore();}
      if(step===0){const src=[[-8,50],[-9,33],[31,30],[45,13],[44,33],[29,41],[55,24],[3,47]];
        src.forEach((s,i)=>{const x=mx(s[0]),y=my(s[1]);const p=cl((sp*1.6-i*.08)%1.2);g.save();g.strokeStyle='rgba(107,29,42,.8)';g.lineWidth=4;g.setLineDash([2,10]);g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+(PX-x)*Math.min(1,sp*2.2-i*.1),y+(PY-y)*Math.min(1,sp*2.2-i*.1));g.stroke();g.restore();g.fillStyle='#6B1D2A';g.beginPath();g.arc(x,y,8,0,7);g.fill();
          const q=cl(sp*2.2-i*.1);if(q>0&&q<1)g.drawImage(GLOW,x+(PX-x)*q-18,y+(PY-y)*q-18,36,36);});
        K.glow(g,PX,PY,80,1);g.fillStyle='#F6E3A0';K.star8(g,PX,PY,14);g.fill();K.text(g,'Palermo',PX+24,PY-14,{font:`700 30px ${K.F.in}`,color:K.C.ink,align:'left',halo:'rgba(236,224,192,.9)',haloW:7});
        K.label(g,'Travellers · sailors · merchants',0,330,eo(sp*3-.4),'center',22);}
      else if(step===1){g.fillStyle='rgba(4,20,20,.6)';g.fillRect(-460,-373,920,746);
        const cards=[['Traveller 1','The river runs north',true],['Traveller 2','The river runs north',true],['Traveller 3','The river runs south',false]];
        cards.forEach((c,i)=>{const a=eo(sp*3-i*.35);if(a<=0)return;const y=-230+i*170;g.save();g.globalAlpha*=a;g.translate((1-a)*-60,0);K.parchment(g,-330,y,560,130,i+4);
          K.text(g,c[0],-300,y+50,{font:`600 26px ${K.F.in}`,color:K.C.burg,align:'left'});K.text(g,c[1],-300,y+98,{font:`italic 600 40px ${K.F.cg}`,color:INK,align:'left'});
          const m=eo(sp*3-1.2-i*.2);g.globalAlpha=a*m;if(c[2]){g.strokeStyle='#3c7a3c';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(290,y+60);g.lineTo(320,y+92);g.lineTo(370,y+30);g.stroke();}else{g.strokeStyle=K.C.burg;g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(295,y+35);g.lineTo(365,y+95);g.moveTo(365,y+35);g.lineTo(295,y+95);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(-320,y+84);g.lineTo(220,y+84);g.stroke();}g.restore();});
        K.label(g,'Keep what witnesses agree on',0,330,eo(sp*3-1.8),'center',22);}
      else if(step===2){const p=eo(sp*1.6);g.strokeStyle=K.C.burg;g.lineWidth=3;
        for(let i=1;i<7;i++){const y=-373+i*746/7;g.beginPath();g.moveTo(-460,y);g.lineTo(-460+920*cl(p*1.4-i*.05),y);g.stroke();}
        g.setLineDash([8,8]);for(let i=1;i<10;i++){const x=-460+i*92;g.beginPath();g.moveTo(x,-373);g.lineTo(x,-373+746*cl(p*1.4-.3-i*.03));g.stroke();}g.setLineDash([]);
        const k=Math.floor(p*70);g.fillStyle='rgba(201,162,39,.18)';for(let i=0;i<k;i++){const r=Math.floor(i/10),c=i%10;g.fillRect(-460+c*92,-373+r*746/7,92,746/7);}
        K.text(g,`${Math.min(70,k)} / 70`,0,20,{font:`700 90px ${K.F.cz}`,color:K.C.goldL,halo:'rgba(4,20,20,.75)',haloW:12,a:eo(sp*3-.3)});
        K.label(g,'7 climate bands × 10 sections',0,330,eo(sp*3-.6),'center',22);}
      else{const r=eo(sp*1.8);g.save();g.rotate(Math.PI*r);const s=1-.35*eo(sp*2-.6);g.scale(s,s);if(sp<.55){g.drawImage(MAP,-460,-373);}g.restore();
        const d=eo(sp*2.5-1.2);if(d>0){g.save();g.globalAlpha*=d;disc(g,K,290,Math.PI,lt);g.restore();}
        K.label(g,'South at the top',0,-340,eo(sp*3-.6),'center',24);K.label(g,'Silver planisphere · 1154',0,345,d,'center',22);}
    }
  };
})();
