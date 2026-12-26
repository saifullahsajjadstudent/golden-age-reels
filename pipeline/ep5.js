const CONFIG={
  episodeNumber:5,
  slug:'astrolabe',
  inventionName:'The Astrolabe',
  inventionTitle:'One plate for the whole world',
  inventorName:'Al-Zarqali',
  inventorFullName:'Abu Ishaq Ibrahim ibn Yahya al-Zarqali',
  inventorArabic:'أبو إسحاق إبراهيم الزرقالي',
  century:'11th Century',
  city:'Toledo',
  portrait:{turban:1.15,beard:.8},
  hookLine:'Before GPS, this told you the *time from the stars.* In *Toledo,* one craftsman made it work *anywhere on Earth.*',
  hookAncientCaption:'Toledo · 11th century',
  humanLine:'Known in Europe as Arzachel. He began as a craftsman building instruments for astronomers, and became one of the great astronomers of al-Andalus.',
  problemTitle:'One plate per place',
  problem:'The astrolabe came from ancient Greece, and Islamic astronomers refined it for centuries. But each plate worked for only one latitude. Travel far, and you needed another plate.',
  howItWorksSteps:[
    'Hang it from the ring and sight a star along the rule',
    "Read the star's height on the scale around the edge",
    'His saphea: one universal plate, drawn on a new projection',
    'Turn the rule across the grid to work at any latitude'
  ],
  legacyCities:[
    {name:'Baghdad',lon:44.4,lat:33.3,note:'Astrolabe makers, 9th c.',align:'right',dy:40},
    {name:'Aleppo',lon:37.2,lat:36.2,note:"al-'Ijliya, 10th c.",align:'left',dy:-22},
    {name:'Toledo',lon:-4.0,lat:39.9,note:'Saphea, 11th c.',align:'left',dy:30},
    {name:'London',lon:-0.1,lat:51.5,note:"Chaucer's treatise, c. 1391",align:'left'}
  ],
  todayLine:'Finding time and place from the sky now runs on GPS.',
  endCredit:'Al-Zarqali · Toledo · 11th century',
  nextTeaser:'You decide',
  outroLine:'Which invention should be No. 006?',
  shotList:[
    ['0:00–0:02','Gold dust, star logo, title "The Astrolabe".'],
    ['0:02–0:06','HOOK. A phone with a map pin and compass morphs into a gleaming brass astrolabe with a rotating rete.'],
    ['0:06–0:12','PERSON. Medallion silhouette with a small astrolabe. "أبو إسحاق إبراهيم الزرقالي", "Al-Zarqali", "11th Century • Toledo", known as Arzachel.'],
    ['0:12–0:17','PROBLEM. A fan of brass plates labelled 30°, 36°, 42°: one plate per latitude.'],
    ['0:17–0:29','INVENTION. (1) The astrolabe hangs and a gold sight line reaches a star. (2) An altitude arc reads 42°. (3) The universal saphea grid draws itself. (4) The rule sweeps the grid as readouts cycle Toledo, Baghdad, London.'],
    ['0:29–0:35','LEGACY. Baghdad, Aleppo, Toledo, London (Chaucer\'s Treatise on the Astrolabe, c. 1391). A "Today" card shows the GPS phone.'],
    ['0:35–0:38','END CARD. No. 005, next: "You decide".'],
    ['0:38–0:40','OUTRO. "Which invention should be No. 006? Comment below." Frame closes.']
  ],
  sources:[
    'History of Science Museum, University of Oxford: astrolabe collection and catalogue (one of the largest collections of Islamic and European astrolabes).',
    'David A. King, "In Synchrony with the Heavens: Studies in Astronomical Timekeeping and Instrumentation in Medieval Islamic Civilization", Vol. 2 (Brill, 2005), on al-Zarqali\'s universal plate (saphea).'
  ],
  accuracyNote:"The astrolabe is not a Muslim invention: its theory goes back to Greek astronomy, and the earliest surviving treatise is by John Philoponus (6th century). Muslim astronomers refined it and made it widespread. Al-Zarqali's universal plate (the saphea) is well documented. The 10th-century maker al-'Ijliya is known from a single mention in Ibn al-Nadim's Fihrist, so that stop needs verification. Swap it out if you want only firm claims."
};

const EP=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);
  const ENG='rgba(60,38,8,.6)';
  function sapheaGrid(g,K,R,p=1,col=ENG){g.save();g.beginPath();g.arc(0,0,R,0,7);g.clip();g.strokeStyle=col;g.lineWidth=1.6;
    const draw=(rot,a)=>{g.save();g.rotate(rot);g.globalAlpha*=a;
      for(let k=1;k<=5;k++){const th=k*Math.PI/12;if(k/5>p*1.2)continue;const cx=R/Math.tan(th),r=R/Math.sin(th);[1,-1].forEach(sd=>{g.beginPath();g.arc(sd*cx,0,r,0,7);g.stroke();});}
      for(let k=1;k<=5;k++){const ph=k*Math.PI/12;if(k/5>p*1.2)continue;const cy=R/Math.cos(ph),r=R*Math.tan(ph);[1,-1].forEach(sd=>{g.beginPath();g.arc(0,sd*cy,r,0,7);g.stroke();});}
      g.beginPath();g.moveTo(-R,0);g.lineTo(R,0);g.moveTo(0,-R);g.lineTo(0,R);g.stroke();g.restore();};
    draw(0,1);draw(23.5*Math.PI/180,.55);g.restore();}
  function astro(g,K,R,t,o={}){
    K.shadow(g,0,R*1.12,R*1.05,R*.16,.55);
    g.save();g.fillStyle=K.brass(g,-R*.3,-R*1.3,R*.3,-R*.9);g.beginPath();g.moveTo(-R*.32,-R*.92);g.bezierCurveTo(-R*.34,-R*1.08,-R*.16,-R*1.12,-R*.12,-R*1.2);g.lineTo(R*.12,-R*1.2);g.bezierCurveTo(R*.16,-R*1.12,R*.34,-R*1.08,R*.32,-R*.92);g.closePath();g.fill();
    g.strokeStyle=K.brass(g,-30,-R*1.4,30,-R*1.2);g.lineWidth=R*.045;g.beginPath();g.arc(0,-R*1.3,R*.09,0,7);g.stroke();g.restore();
    g.fillStyle=K.brass(g,-R,-R,R,R);g.beginPath();g.arc(0,0,R,0,7);g.fill();
    g.fillStyle=K.radial(g,-R*.3,-R*.3,R*1.1,[[0,'#E9C46A'],[.6,'#B8892E'],[1,'#7a5416']]);g.beginPath();g.arc(0,0,R*.84,0,7);g.fill();
    g.strokeStyle=ENG;g.lineWidth=2;g.beginPath();g.arc(0,0,R*.84,0,7);g.stroke();g.beginPath();g.arc(0,0,R*.93,0,7);g.stroke();
    for(let i=0;i<72;i++){const a=i/72*Math.PI*2;const l=i%6?R*.04:R*.08;g.beginPath();g.moveTo(Math.cos(a)*R*.84,Math.sin(a)*R*.84);g.lineTo(Math.cos(a)*(R*.84+l),Math.sin(a)*(R*.84+l));g.stroke();}
    if(o.saphea!==undefined){sapheaGrid(g,K,R*.84,o.saphea);}
    else{g.strokeStyle=ENG;g.lineWidth=1.5;for(let k=0;k<7;k++){g.beginPath();g.arc(0,-R*.12+k*R*.03,R*(.15+k*.09),0,7);g.stroke();}
      g.save();g.rotate((o.rete??t*.12));g.strokeStyle=K.brass(g,-R,0,R,0);g.lineWidth=R*.035;g.beginPath();g.arc(0,-R*.22,R*.55,0,7);g.stroke();g.beginPath();g.arc(0,0,R*.62,0,7);g.globalAlpha=.6;g.stroke();g.globalAlpha=1;
      g.lineWidth=R*.025;for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.2;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R*.7,Math.sin(a)*R*.7);g.stroke();g.fillStyle=K.brass(g,-R,0,R,0);g.beginPath();const x=Math.cos(a)*R*.72,y=Math.sin(a)*R*.72;g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a+1.6)*R*.06,y+Math.sin(a+1.6)*R*.06,x+Math.cos(a)*R*.1,y+Math.sin(a)*R*.1);g.fill();}g.restore();}
    if(o.rule!==undefined){g.save();g.rotate(o.rule);g.fillStyle=K.brass(g,0,-R*.05,0,R*.05);g.beginPath();g.moveTo(-R*.9,0);g.lineTo(-R*.2,-R*.05);g.lineTo(R*.2,-R*.05);g.lineTo(R*.9,0);g.lineTo(R*.2,R*.05);g.lineTo(-R*.2,R*.05);g.closePath();g.fill();g.strokeStyle='rgba(60,38,8,.7)';g.lineWidth=1.5;g.stroke();g.restore();}
    g.fillStyle=K.radial(g,-4,-4,R*.06,[[0,'#FFF0B8'],[1,'#7a5416']]);g.beginPath();g.arc(0,0,R*.05,0,7);g.fill();
    g.fillStyle='rgba(255,250,220,.22)';g.beginPath();g.ellipse(-R*.38,-R*.42,R*.42,R*.14,-.75,0,7);g.fill();
  }
  function phone(g,K,t){K.shadow(g,20,285,230,40,.5);
    g.fillStyle='#1a1c1f';K.rr(g,-160,-290,320,570,50);g.fill();g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=3;g.stroke();
    g.save();K.rr(g,-146,-276,292,542,40);g.clip();g.fillStyle='#E7E2D4';g.fillRect(-150,-280,300,560);
    g.strokeStyle='#ffffff';g.lineWidth=14;[[-150,-100,150,40],[-60,-280,40,280],[-150,160,150,90]].forEach(l=>{g.beginPath();g.moveTo(l[0],l[1]);g.lineTo(l[2],l[3]);g.stroke();});
    g.fillStyle='#BFD8B8';g.fillRect(60,-240,80,90);g.fillStyle='#AFCBE3';g.beginPath();g.ellipse(-90,170,70,40,0,0,7);g.fill();
    g.strokeStyle='#3b82f6';g.lineWidth=8;g.setLineDash([2,14]);g.lineCap='round';g.beginPath();g.moveTo(-100,200);g.quadraticCurveTo(-20,80,0,-30);g.stroke();g.setLineDash([]);
    const b=Math.sin(t*3)*6;g.fillStyle=K.C.burg;g.beginPath();g.arc(0,-80+b,30,Math.PI,0);g.lineTo(0,-20+b);g.closePath();g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,-80+b,11,0,7);g.fill();
    g.fillStyle='rgba(20,20,20,.85)';g.beginPath();g.arc(95,-215,30,0,7);g.fill();g.fillStyle='#e74c3c';g.beginPath();g.moveTo(95,-238);g.lineTo(102,-215);g.lineTo(88,-215);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(95,-192);g.lineTo(102,-215);g.lineTo(88,-215);g.fill();
    g.restore();}
  return{
    drawModern(g,t,K){phone(g,K,t);},
    drawAncient(g,t,K){g.save();g.translate(0,25);astro(g,K,225,t,{rule:-.5+Math.sin(t*.8)*.15});g.restore();},
    drawProp(g,t,K){astro(g,K,40,t,{});},
    drawProblem(g,lt,K){
      const labs=['30°','36°','42°'];
      labs.forEach((l,i)=>{const x=-220+i*190,y=-20+i*25,R=170;g.save();g.translate(x,y);K.shadow(g,0,R+10,R,20,.35);g.fillStyle=K.radial(g,-R*.3,-R*.3,R*1.2,[[0,'#E9C46A'],[.6,'#B8892E'],[1,'#6a4612']]);g.beginPath();g.arc(0,0,R,0,7);g.fill();
        g.strokeStyle=ENG;g.lineWidth=1.6;for(let k=0;k<6;k++){g.beginPath();g.arc(0,-R*.1*(i+1)*.5+k*R*.04,R*(.15+k*.13),0,7);g.stroke();}
        g.beginPath();g.arc(0,R*(.6-i*.12),R*.9,Math.PI*1.15,Math.PI*1.85);g.lineWidth=3;g.strokeStyle=K.C.burg;g.stroke();
        g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.ellipse(-R*.35,-R*.4,R*.35,R*.1,-.7,0,7);g.fill();g.restore();
        K.text(g,l,x,y+R+60,{font:`700 40px ${K.F.cz}`,color:K.C.goldL});});
      const p=.5+.5*Math.sin(lt*2.4);K.text(g,'?',360,-160,{font:`700 150px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*p});
      K.label(g,'One plate for every latitude',0,-270,.95,'center',24);
    },
    drawInvention(g,step,sp,lt,K){
      const R=230,cx=-110,cy=40;
      const starX=330,starY=-270;
      const ang=Math.atan2(starY-cy,starX-cx);
      if(step<=1){
        g.save();g.translate(cx,cy);g.rotate(Math.sin(lt*1.2)*.015);astro(g,K,R,lt,{rule:ang,rete:.4});g.restore();
        K.glow(g,starX,starY,70,.9+.1*Math.sin(lt*6));g.fillStyle='#FFF6D6';K.star8(g,starX,starY,16);g.fill();
        const p=step===0?eo(sp*1.6):1;g.save();g.strokeStyle=K.C.goldL;g.lineWidth=3;g.setLineDash([10,10]);g.lineDashOffset=-lt*40;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+(starX-cx)*p,cy+(starY-cy)*p);g.stroke();g.restore();
        if(step===0){K.callout(g,cx,cy-R*1.3,-330,-330,'Ring',eo(sp*2),'left');K.label(g,'Sight line',190,-120,eo(sp*2-.6),'center',22);}
        if(step===1){const q=eo(sp*1.6);g.save();g.strokeStyle=K.C.burg;g.lineWidth=3;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+R*1.5,cy);g.stroke();g.strokeStyle=K.C.goldL;g.lineWidth=6;g.beginPath();g.arc(cx,cy,R*1.28,0,ang*q,true);g.stroke();g.restore();
          K.text(g,`${Math.round(42*q)}°`,cx+R*1.62,cy-60,{font:`700 64px ${K.F.cz}`,color:K.C.goldL,a:q});
          K.label(g,'Star altitude',cx+R*1.62,cy-14,q,'center',22);K.label(g,'Horizon',cx+R*1.62,cy+40,q,'center',20);}
      }else{
        const rr=R*1.15;
        const rule=step===3?-.9+Math.sin(lt*1.3)*.9:undefined;
        g.save();g.translate(0,step===3?-20:0);astro(g,K,rr,lt,{saphea:step===2?eo(sp*1.4):1,rule});g.restore();
        if(step===2){K.callout(g,rr*.3,-rr*.3,150,-330,'Meridian arcs',eo(sp*2-.4),'left');K.callout(g,-rr*.35,rr*.2,-260,330,'One plate, all latitudes',eo(sp*2-.8),'left');}
        else{const L=[['Toledo','40° N'],['Baghdad','33° N'],['London','51° N']];const k=Math.floor(lt*1.1)%3;const f=(lt*1.1)%1;const a=Math.min(1,f*4,(1-f)*4);
          K.text(g,L[k][0],-12,rr*1.22+22,{font:`700 40px ${K.F.pf}`,a,align:'right',halo:'rgba(4,20,20,.7)'});K.text(g,L[k][1],12,rr*1.22+22,{font:`700 40px ${K.F.cz}`,color:K.C.goldL,a,align:'left',halo:'rgba(4,20,20,.7)'});}
      }
    }
  };
})();
