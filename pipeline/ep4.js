const CONFIG={
  episodeNumber:4,
  slug:'algebra',
  inventionName:'Algebra',
  inventionTitle:'Restoring and balancing',
  inventorName:'Al-Khwarizmi',
  inventorFullName:'Muhammad ibn Musa al-Khwarizmi',
  inventorArabic:'محمد بن موسى الخوارزمي',
  century:'9th Century',
  city:'Baghdad',
  portrait:{turban:.95,beard:1.1},
  hookLine:'Every time you *solve for x,* you use his method. It was written in *Baghdad,* about 1,200 years ago.',
  hookAncientCaption:'Baghdad · c. 820',
  humanLine:"A scholar at Baghdad's House of Wisdom. His Latinised name, Algoritmi, gave us the word 'algorithm'.",
  problemTitle:'Tricks, not a method',
  problem:'Babylonian and Greek mathematicians solved some equations, but case by case. There was no systematic method for whole families of equations.',
  howItWorksSteps:[
    'He sorted equations into six standard types',
    'al-jabr (restoring) and al-muqabala (balancing) simplify each one',
    'Solve x² + 10x = 39 by completing a square',
    'Side = 8, so x = 3. A step-by-step method: an algorithm'
  ],
  legacyCities:[
    {name:'Baghdad',lon:44.4,lat:33.3,note:'al-jabr book, c. 820',align:'right',dy:-14},
    {name:'Segovia',lon:-4.1,lat:40.95,note:'Robert of Chester, 1145',align:'left',dy:-34},
    {name:'Pisa',lon:10.4,lat:43.7,note:'Fibonacci, 1202',align:'left'}
  ],
  todayLine:'Every equation you solve, and every algorithm your phone runs.',
  endCredit:'Al-Khwarizmi · Baghdad · 9th century',
  nextTeaser:'The Astrolabe',
  outroLine:'Which invention should be No. 006?',
  shotList:[
    ['0:00–0:02','Gold dust, star logo, title "Algebra".'],
    ['0:02–0:06','HOOK. A modern calculator showing x² + 10x = 39 morphs into a manuscript page with the completing-the-square figure.'],
    ['0:06–0:12','PERSON. Medallion silhouette with a book. "محمد بن موسى الخوارزمي", "Al-Khwarizmi", "9th Century • Baghdad", House of Wisdom, Algoritmi.'],
    ['0:12–0:17','PROBLEM. A Babylonian-style clay tablet of wedge marks: one problem, one trick.'],
    ['0:17–0:29','INVENTION. (1) Six standard equation types appear as cards (modern notation flagged). (2) al-jabr and al-muqabala shown with his own examples. (3) Geometric square: x², two 5x strips, the missing 25 corner, 64 = 8². (4) x = 3, then Algoritmi to algorithm.'],
    ['0:29–0:35','LEGACY. Baghdad, Segovia (Robert of Chester\'s Latin translation, 1145), Pisa (Fibonacci, 1202). A "Today" card shows the calculator.'],
    ['0:35–0:38','END CARD. No. 004, next: The Astrolabe.'],
    ['0:38–0:40','OUTRO. Comment prompt, frame closes.']
  ],
  sources:[
    'Frederic Rosen (ed. and trans.), "The Algebra of Mohammed ben Musa" (Oriental Translation Fund, London, 1831): English translation of al-Kitab al-mukhtasar fi hisab al-jabr wal-muqabala, including the x² + 10x = 39 example.',
    'J. J. O\'Connor and E. F. Robertson, "Abu Ja\'far Muhammad ibn Musa Al-Khwarizmi", MacTutor History of Mathematics archive, University of St Andrews.'
  ],
  accuracyNote:'Al-Khwarizmi did not invent equations: Babylonian scribes solved quadratic problems, and Diophantus worked on equations in the 3rd century. He is credited with the first systematic treatment of linear and quadratic equations as a subject of its own. The x² symbols are modern; he wrote everything out in words, and the reel labels this.'
};

const EP=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);const lp=(a,b,t)=>a+(b-a)*t;
  const INK='#4a2c14',RED='#8a2a20';
  function squareFig(g,K,x,y,s,ink,lt,p=1){
    const X=s,F=s*.5;
    if(ink){g.strokeStyle=ink;g.lineWidth=3;g.strokeRect(x,y,X,X);g.strokeRect(x+X,y,F,X);g.strokeRect(x,y+X,X,F);g.setLineDash([8,6]);g.strokeRect(x+X,y+X,F,F);g.setLineDash([]);return;}
    g.fillStyle=K.gold(g,x,y,x+X,y+X);g.fillRect(x,y,X,X);
    g.fillStyle='rgba(107,29,42,.9)';g.fillRect(x+X,y,F,X);g.fillRect(x,y+X,X,F);
    g.strokeStyle='#F5EFE0';g.lineWidth=2;g.strokeRect(x,y,X,X);g.strokeRect(x+X,y,F,X);g.strokeRect(x,y+X,X,F);
  }
  return{
    drawModern(g,t,K){
      K.shadow(g,10,285,220,40,.5);
      const b=g.createLinearGradient(-200,-300,200,300);b.addColorStop(0,'#3d4248');b.addColorStop(1,'#15171a');g.fillStyle=b;K.rr(g,-190,-290,380,570,40);g.fill();g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=3;g.stroke();
      g.fillStyle='#9fb08a';K.rr(g,-160,-250,320,150,14);g.fill();g.fillStyle='rgba(0,0,0,.08)';g.fillRect(-150,-240,300,10);
      K.text(g,'x² + 10x = 39',140,-160,{font:`500 44px ${K.F.in}`,color:'#1d2616',align:'right'});
      K.text(g,'x = 3',140,-118,{font:`600 30px ${K.F.in}`,color:'#1d2616',align:'right'});
      for(let r=0;r<5;r++)for(let c=0;c<4;c++){const x=-150+c*78,y=-70+r*66;g.fillStyle=c===3?K.gold(g,x,y,x,y+50):(r===0?'#5a2a30':'#2c3036');K.rr(g,x,y,66,52,12);g.fill();g.fillStyle='rgba(255,255,255,.12)';K.rr(g,x+3,y+3,60,18,9);g.fill();}
      const lab=['C','(',')','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','x','='];
      lab.forEach((l,i)=>{const r=Math.floor(i/4),c=i%4;K.text(g,l,-117+c*78,-34+r*66,{font:`600 26px ${K.F.in}`,color:c===3?'#2a1a08':'#F5EFE0'});});
    },
    drawAncient(g,t,K){
      g.save();g.rotate(.03);K.parchment(g,-240,-280,480,560,12);
      K.scribble(g,-200,-230,400,5,32,4,INK,.8);
      squareFig(g,K,-120,-40,150,INK);
      K.text(g,'x²',-45,48,{font:`italic 600 34px ${K.F.cg}`,color:INK});
      K.scribble(g,-200,220,400,1,30,8,INK,.8);
      g.restore();
    },
    drawProp(g,t,K){g.save();g.rotate(-.2);g.fillStyle='#5a2a1a';K.rr(g,-46,-56,92,112,6);g.fill();g.fillStyle='#e6d6ae';K.rr(g,-40,-50,80,100,4);g.fill();g.strokeStyle=INK;g.lineWidth=2;g.strokeRect(-22,-26,30,30);g.strokeRect(8,-26,15,30);g.strokeRect(-22,4,30,15);g.restore();},
    drawProblem(g,lt,K){
      K.shadow(g,0,270,300,30,.5);
      g.fillStyle=K.radial(g,-60,-60,460,[[0,'#cdb48a'],[.6,'#a8875a'],[1,'#6e5232']]);K.rr(g,-260,-250,520,500,60);g.fill();
      const R=K.rng(21);g.fillStyle='rgba(60,40,20,.55)';
      for(let r=0;r<9;r++)for(let c=0;c<10;c++){if(R()<.25)continue;const x=-220+c*45+R()*8,y=-200+r*48;g.beginPath();if(R()<.5){g.moveTo(x,y);g.lineTo(x+22,y+6);g.lineTo(x,y+12);}else{g.moveTo(x,y);g.lineTo(x+6,y+24);g.lineTo(x+12,y);}g.closePath();g.fill();}
      g.strokeStyle='rgba(60,40,20,.35)';g.lineWidth=3;K.rr(g,-260,-250,520,500,60);g.stroke();
      const p=.5+.5*Math.sin(lt*2.4);K.text(g,'?',350,90,{font:`700 180px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*p});
      K.label(g,'One problem, one trick',0,300,.95,'center',24);
    },
    drawInvention(g,step,sp,lt,K){
      if(step===0){
        const T=['ax² = bx','ax² = c','bx = c','ax² + bx = c','ax² + c = bx','bx + c = ax²'];
        T.forEach((s,i)=>{const a=eo(sp*3.5-i*.35);if(a<=0)return;const c=i%2,r=Math.floor(i/2);const x=-400+c*410,y=-290+r*175;g.save();g.globalAlpha*=a;g.translate(0,(1-a)*20);
          g.fillStyle='rgba(245,239,224,.06)';K.rr(g,x,y,380,140,16);g.fill();g.strokeStyle='rgba(232,199,102,.5)';g.lineWidth=2;g.stroke();
          K.text(g,String(i+1),x+36,y+84,{font:`700 34px ${K.F.cz}`,color:K.C.goldL});
          K.text(g,s,x+210,y+86,{font:`italic 600 46px ${K.F.pf}`,color:K.C.ivory});g.restore();});
        K.label(g,'Modern notation. He wrote it all in words',0,265,eo(sp*2-1),'center',22);
      }else if(step===1){
        const rows=[['x² = 40x − 4x²','5x² = 40x','al-jabr · restoring'],['50 + x² = 29 + 10x','21 + x² = 10x','al-muqabala · balancing']];
        rows.forEach((r,i)=>{const y=-240+i*290;const a=eo(sp*3-i*1.1);if(a<=0)return;const m=eo(sp*3-i*1.1-.6);
          K.label(g,r[2],0,y,a,'center',26);
          K.text(g,r[0],0,y+70,{font:`italic 600 46px ${K.F.pf}`,a:a*.85});
          K.arrow(g,0,y+95,0,y+140,m,m);
          K.text(g,r[1],0,y+200,{font:`italic 700 56px ${K.F.pf}`,color:K.C.goldL,a:m});});
        K.label(g,"His own worked examples",0,320,eo(sp*2-1.2),'center',22);
      }else if(step===2){
        const s=200,x0=-390,y0=-250;const a1=eo(sp*4),a2=eo(sp*4-1),a3=eo(sp*4-2);
        g.save();g.globalAlpha*=a1;g.fillStyle=K.gold(g,x0,y0,x0+s,y0+s);g.fillRect(x0,y0,s,s);g.restore();
        K.text(g,'x²',x0+s/2,y0+s/2+18,{font:`italic 700 56px ${K.F.pf}`,color:K.C.teal,a:a1});
        g.save();g.globalAlpha*=a2;g.fillStyle=K.C.burg;g.fillRect(x0+s,y0,s*.5,s);g.fillRect(x0,y0+s,s,s*.5);g.strokeStyle=K.C.ivory;g.lineWidth=2;g.strokeRect(x0+s,y0,s*.5,s);g.strokeRect(x0,y0+s,s,s*.5);g.restore();
        K.text(g,'5x',x0+s*1.25,y0+s/2+14,{font:`italic 600 40px ${K.F.pf}`,a:a2});K.text(g,'5x',x0+s/2,y0+s*1.25+14,{font:`italic 600 40px ${K.F.pf}`,a:a2});
        g.save();g.globalAlpha*=a3;g.setLineDash([10,8]);g.strokeStyle=K.C.goldL;g.lineWidth=3;g.strokeRect(x0+s,y0+s,s*.5,s*.5);g.setLineDash([]);g.fillStyle=`rgba(232,199,102,${.25+.15*Math.sin(lt*5)})`;g.fillRect(x0+s,y0+s,s*.5,s*.5);g.restore();
        K.text(g,'25',x0+s*1.25,y0+s*1.25+14,{font:`700 40px ${K.F.pf}`,color:K.C.goldL,a:a3});
        K.text(g,'x',x0+s/2,y0-14,{font:`italic 600 32px ${K.F.cg}`,color:K.C.sand,a:a1});K.text(g,'5',x0+s*1.25,y0-14,{font:`italic 600 32px ${K.F.cg}`,color:K.C.sand,a:a2});
        const tx=215;
        K.text(g,'x² + 10x = 39',tx,-180,{font:`italic 600 40px ${K.F.pf}`,a:a1});
        K.text(g,'+ 25 to complete',tx,-90,{font:`500 30px ${K.F.in}`,color:K.C.goldL,a:a3});
        K.text(g,'39 + 25 = 64',tx,0,{font:`italic 600 44px ${K.F.pf}`,a:eo(sp*4-2.6)});
        K.text(g,'= 8 × 8',tx,70,{font:`italic 700 50px ${K.F.pf}`,color:K.C.goldL,a:eo(sp*4-3)});
        K.label(g,'Shown as geometry, not symbols',0,300,eo(sp*3-1),'center',22);
      }else{
        K.text(g,'x + 5 = 8',0,-190,{font:`italic 600 56px ${K.F.pf}`,a:eo(sp*3)});
        const p=eo(sp*3-.6);K.glow(g,0,-60,200,p*.8);
        K.text(g,'x = 3',0,-30+(1-p)*20,{font:`italic 700 120px ${K.F.pf}`,color:K.C.goldL,a:p});
        const q=eo(sp*3-1.4);
        K.text(g,'Algoritmi',-190,150,{font:`italic 600 54px ${K.F.cg}`,color:K.C.sand,a:q});
        K.arrow(g,-50,135,50,135,q,q);
        K.text(g,'algorithm',190,150,{font:`700 54px ${K.F.pf}`,color:K.C.ivory,a:eo(sp*3-1.8)});
        K.label(g,'His name became a word',0,260,eo(sp*3-2),'center',22);
      }
    }
  };
})();
