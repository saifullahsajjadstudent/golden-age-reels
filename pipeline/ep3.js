const CONFIG={
  episodeNumber:3,
  slug:'surgical-instruments',
  inventionName:'Surgical Instruments',
  inventionTitle:'A surgery book with pictures',
  inventorName:'Al-Zahrawi',
  inventorFullName:'Abu al-Qasim Khalaf ibn al-Abbas al-Zahrawi',
  inventorArabic:'أبو القاسم الزهراوي',
  century:'10th Century',
  city:'Córdoba',
  portrait:{turban:1.1,beard:.9},
  hookLine:'Surgeons still use tools shaped like these. *Over 1,000 years ago,* a doctor near *Córdoba* drew them in one book.',
  hookAncientCaption:'Córdoba · c. 1000',
  humanLine:'Known in Europe as Albucasis. A physician of al-Andalus who wrote a 30-volume medical encyclopedia, the Kitab al-Tasrif.',
  problemTitle:'Tools without pictures',
  problem:'Earlier Greek and Roman surgical texts described operations mostly in words, with few or no drawings. Readers had to guess what each tool looked like.',
  howItWorksSteps:[
    'He drew each instrument beside the text that explains its use',
    'Around 200 tools: scalpels, hooks, forceps, saws and probes',
    'Historians credit him with early use of catgut for internal stitches',
    'Clear drawings meant other surgeons could copy each tool exactly'
  ],
  legacyCities:[
    {name:'Córdoba',lon:-4.8,lat:37.9,note:'Kitab al-Tasrif, c. 1000',align:'left',dx:20,dy:52},
    {name:'Toledo',lon:-4.0,lat:39.9,note:'Latin translation, 12th c.',align:'left',dx:26,dy:-44},
    {name:'Avignon',lon:4.8,lat:43.95,note:'Guy de Chauliac cites him, 1363',align:'left',dy:-30}
  ],
  todayLine:'Scalpels, forceps and hooks: shapes surgeons still recognise.',
  endCredit:'Al-Zahrawi · Córdoba · 10th century',
  nextTeaser:'Algebra',
  outroLine:'Which invention should be No. 006?',
  shotList:[
    ['0:00–0:02','Gold dust, star logo, title "Surgical Instruments".'],
    ['0:02–0:06','HOOK. A steel tray with a modern scalpel and forceps morphs into an illustrated parchment page with ink drawings of tools.'],
    ['0:06–0:12','PERSON. Medallion silhouette with a scalpel. "أبو القاسم الزهراوي", "Al-Zahrawi", "10th Century • Córdoba", known in Europe as Albucasis.'],
    ['0:12–0:17','PROBLEM. A dense text-only scroll with no drawings and a question mark.'],
    ['0:17–0:29','INVENTION. (1) Manuscript page with a drawing beside its instructions. (2) Five gleaming steel tools labelled. (3) Curved needle stitching tissue with catgut. (4) Ink drawing, arrow, identical steel forceps.'],
    ['0:29–0:35','LEGACY. Córdoba, Toledo (Gerard of Cremona\'s Latin translation), Avignon (Guy de Chauliac, 1363). A "Today" card shows the modern tray.'],
    ['0:35–0:38','END CARD. No. 003, next: Algebra.'],
    ['0:38–0:40','OUTRO. Comment prompt, frame closes.']
  ],
  sources:[
    'M. S. Spink and G. L. Lewis, "Albucasis on Surgery and Instruments: A Definitive Edition of the Arabic Text with English Translation and Commentary" (Wellcome Institute for the History of Medicine, 1973).',
    'U.S. National Library of Medicine, "Islamic Culture and the Medical Arts" online exhibition (section on al-Zahrawi and surgery).'
  ],
  accuracyNote:"'Around 200' is the commonly cited approximate count of instruments illustrated in the surgical book (Book 30) of the Tasrif. Catgut is phrased as 'historians credit' because it is a secondary-literature attribution. He lived at or near Madinat al-Zahra, just outside Córdoba."
};

const EP=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);
  function scalpel(g,K,L,ink){const h=L*.065;if(ink){g.strokeStyle=ink;g.lineWidth=2.5;}
    g.beginPath();g.moveTo(0,-h/2);g.lineTo(L*.62,-h/2);g.lineTo(L*.66,-h*.3);g.lineTo(L*.66,h*.3);g.lineTo(L*.62,h/2);g.lineTo(0,h/2);g.closePath();ink?g.stroke():(g.fillStyle=K.steel(g,0,-h/2,0,h/2),g.fill());
    if(!ink){g.strokeStyle='rgba(60,70,80,.5)';g.lineWidth=2;for(let i=1;i<8;i++){g.beginPath();g.moveTo(L*.06*i,-h/2+3);g.lineTo(L*.06*i,h/2-3);g.stroke();}}
    g.beginPath();g.moveTo(L*.66,-h*.25);g.lineTo(L*.8,-h*.3);g.quadraticCurveTo(L*.98,-h*.2,L,h*.1);g.quadraticCurveTo(L*.9,h*.55,L*.66,h*.25);g.closePath();ink?g.stroke():(g.fillStyle=K.steel(g,0,-h,0,h),g.fill());}
  function hook(g,K,L,ink){const h=L*.045;if(ink){g.strokeStyle=ink;g.lineWidth=2.5;}else{g.strokeStyle=K.steel(g,0,-h,0,h);g.lineWidth=h;}g.lineCap='round';
    if(!ink){g.fillStyle=K.steel(g,0,-h*1.6,0,h*1.6);K.rr(g,0,-h*.9,L*.4,h*1.8,h*.9);g.fill();}else{K.rr(g,0,-h*.9,L*.4,h*1.8,h*.9);g.stroke();}
    g.beginPath();g.moveTo(L*.4,0);g.lineTo(L*.88,0);g.arc(L*.88,-L*.06,L*.06,Math.PI/2,-Math.PI/2*1.2,true);g.stroke();}
  function forceps(g,K,L,open,ink){g.save();const h=L*.045;[-1,1].forEach(sd=>{g.save();g.rotate(sd*open);if(ink){g.strokeStyle=ink;g.lineWidth=2.5;}g.beginPath();g.moveTo(0,0);g.lineTo(L,sd*h*.2);g.lineTo(L,sd*h*1.1);g.lineTo(L*.4,sd*h*1.4);g.quadraticCurveTo(L*.1,sd*h*1.6,0,sd*h*.4);g.closePath();ink?g.stroke():(g.fillStyle=K.steel(g,0,-h*2,0,h*2),g.fill());if(!ink){g.strokeStyle='rgba(60,70,80,.4)';g.lineWidth=1.5;for(let i=0;i<5;i++){g.beginPath();g.moveTo(L*(.55+i*.07),sd*h*.4);g.lineTo(L*(.55+i*.07),sd*h*1.1);g.stroke();}}g.restore();});g.restore();}
  function saw(g,K,L,ink){const h=L*.12;if(ink){g.strokeStyle=ink;g.lineWidth=2.5;}
    if(ink){K.rr(g,0,-h*.5,L*.3,h,h*.4);g.stroke();}else{const w=g.createLinearGradient(0,-h,0,h);w.addColorStop(0,'#9a6a3a');w.addColorStop(.5,'#c79a62');w.addColorStop(1,'#5a3a1a');g.fillStyle=w;K.rr(g,0,-h*.5,L*.3,h,h*.4);g.fill();}
    g.beginPath();g.moveTo(L*.3,-h*.4);g.lineTo(L,-h*.25);for(let i=0;i<=14;i++){const x=L-(i*(L*.7)/14);g.lineTo(x,i%2?h*.45:h*.25);}g.lineTo(L*.3,h*.4);g.closePath();ink?g.stroke():(g.fillStyle=K.steel(g,0,-h,0,h),g.fill());}
  function probe(g,K,L,ink){const h=L*.03;if(ink){g.strokeStyle=ink;g.lineWidth=2.5;g.beginPath();g.moveTo(0,0);g.lineTo(L*.92,0);g.stroke();g.beginPath();g.ellipse(L*.95,0,L*.04,L*.025,0,0,7);g.stroke();return;}g.strokeStyle=K.steel(g,0,-h,0,h);g.lineWidth=h*1.4;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(L*.92,0);g.stroke();g.fillStyle=K.radial(g,L*.95,0,L*.05,[[0,'#ffffff'],[1,'#6b747d']],L*.94,-4);g.beginPath();g.ellipse(L*.95,0,L*.045,L*.03,0,0,7);g.fill();}
  const INK='#4a2c14',RED='#8a2a20';
  function page(g,K,x,y,w,h,seed,drawings){K.parchment(g,x,y,w,h,seed);
    K.scribble(g,x+w*.52,y+60,w*.4,Math.floor((h-100)/34),34,seed,INK,.75);
    g.save();g.strokeStyle=RED;g.lineWidth=3;g.beginPath();g.moveTo(x+w*.54,y+38);g.lineTo(x+w*.9,y+38);g.stroke();g.restore();
    if(drawings)drawings(x,y,w,h);}
  return{
    drawModern(g,t,K){
      K.shadow(g,0,250,300,44,.5);
      g.fillStyle=K.steel(g,-300,-200,300,200);K.rr(g,-290,-190,580,420,40);g.fill();
      g.fillStyle=K.radial(g,-60,0,420,[[0,'#dfe6ec'],[1,'#8a949d']]);K.rr(g,-260,-160,520,360,28);g.fill();
      g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=2;K.rr(g,-260,-160,520,360,28);g.stroke();
      g.save();g.translate(-220,-60);g.rotate(.12);K.shadow(g,220,24,230,14,.35);scalpel(g,K,440);g.restore();
      g.save();g.translate(-200,90);g.rotate(-.08);K.shadow(g,200,20,210,14,.35);forceps(g,K,400,.05);g.restore();
      g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(-260,-160);g.lineTo(-80,-160);g.lineTo(-260,40);g.closePath();g.fill();
    },
    drawAncient(g,t,K){
      g.save();g.rotate(-.03);page(g,K,-250,-280,500,560,5,(x,y,w,h)=>{
        g.save();g.translate(x+40,y+90);scalpel(g,K,190,INK);g.restore();
        g.save();g.translate(x+40,y+190);hook(g,K,200,INK);g.restore();
        g.save();g.translate(x+40,y+290);forceps(g,K,200,.06,INK);g.restore();
        g.save();g.translate(x+40,y+400);saw(g,K,200,INK);g.restore();
        g.save();g.translate(x+40,y+480);probe(g,K,200,INK);g.restore();});
      g.restore();
    },
    drawProp(g,t,K){g.save();g.rotate(-1.0);g.translate(-70,0);scalpel(g,K,150);g.restore();},
    drawProblem(g,lt,K){
      const x=-330,y=-250,w=560,h=480;
      K.shadow(g,0,260,320,30,.45);
      g.fillStyle=K.radial(g,0,-40,500,[[0,'#E7DABA'],[1,'#A88C5C']]);g.fillRect(x,y,w,h);
      ['top','bot'].forEach((s,i)=>{const yy=i?y+h:y;const gr=g.createLinearGradient(0,yy-22,0,yy+22);gr.addColorStop(0,'#8a6a3a');gr.addColorStop(.5,'#e3d0a4');gr.addColorStop(1,'#7a5a2a');g.fillStyle=gr;K.rr(g,x-20,yy-22,w+40,44,22);g.fill();g.fillStyle='#5a3a1a';g.beginPath();g.ellipse(x-20,yy,10,22,0,0,7);g.fill();g.beginPath();g.ellipse(x+w+20,yy,10,22,0,0,7);g.fill();});
      K.scribble(g,x+30,y+50,w-60,12,34,9,INK,.75);
      const p=.5+.5*Math.sin(lt*2.4);K.text(g,'?',340,90,{font:`700 180px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*p});
      K.label(g,'Words only. No drawings of the tools',0,295,.95,'center',24);
    },
    drawInvention(g,step,sp,lt,K){
      if(step===0){
        page(g,K,-380,-300,760,580,7,(x,y,w,h)=>{g.save();g.translate(x+50,y+150);scalpel(g,K,300,INK);g.restore();g.save();g.translate(x+50,y+330);forceps(g,K,300,.08,INK);g.restore();
          g.save();g.globalAlpha*=eo(sp*2);g.strokeStyle=K.C.burg;g.lineWidth=4;g.setLineDash([12,8]);K.rr(g,x+25,y+70,w*.46,h-140,14);g.stroke();g.restore();});
        K.callout(g,-230,-260,-300,-330,'The drawing',eo(sp*2.5),'left');
        K.callout(g,170,-260,100,-330,'How to use it',eo(sp*2.5-.6),'left');
      }else if(step===1){
        const tools=[['Scalpel',scalpel],['Hook',hook],['Forceps',forceps],['Bone saw',saw],['Probe',probe]];
        tools.forEach(([n,f],i)=>{const a=eo(sp*3-i*.25);if(a<=0)return;const y=-280+i*130;g.save();g.globalAlpha*=a;g.translate(-380+(1-a)*-40,y);K.shadow(g,230,28,230,10,.35);f===forceps?f(g,K,460,.05):f(g,K,460);g.restore();K.label(g,n,240,y+12,a,'left',24);
          const sh=((lt*.6+i*.2)%1.6)/1.6;g.save();g.globalAlpha*=a*Math.sin(sh*Math.PI)*.8;g.globalCompositeOperation='lighter';const gx=-380+sh*480;const gr=g.createLinearGradient(gx-30,0,gx+30,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(gx-30,y-30,60,60);g.restore();});
      }else if(step===2){
        const top=-40;
        g.fillStyle=K.radial(g,0,top+120,520,[[0,'#d9a38a'],[1,'#8a4a3a']]);g.fillRect(-400,top,800,280);
        g.fillStyle='#e8c2a8';g.fillRect(-400,top,800,40);
        g.fillStyle='#b8705a';for(let i=0;i<8;i++){g.fillRect(-400,top+80+i*26,800,2);}
        const gap=24*(1-eo(sp*1.2));g.fillStyle='#4a1a14';g.beginPath();g.moveTo(-20-gap,top);g.lineTo(20+gap,top);g.lineTo(6,top+170);g.lineTo(-6,top+170);g.closePath();g.fill();
        const n=5;g.save();g.strokeStyle='#efe3c4';g.lineWidth=5;g.lineCap='round';for(let i=0;i<n;i++){const a=eo(sp*1.4*n-i);if(a<=0)continue;const yy=top+30+i*28;g.globalAlpha=a;g.beginPath();g.moveTo(-60,yy);g.bezierCurveTo(-30,yy+18,30,yy-6,60,yy+12);g.stroke();}g.restore();
        const k=clamp01(sp*1.4);const ny=top+30+Math.min(n-1,Math.floor(k*n))*28;g.save();g.translate(90,ny-60);g.rotate(-.5+Math.sin(lt*4)*.1);g.strokeStyle=K.steel(g,-60,-60,60,60);g.lineWidth=8;g.lineCap='round';g.beginPath();g.arc(0,0,70,Math.PI*.15,Math.PI*1.05);g.stroke();g.restore();
        K.callout(g,40,top+60,130,-260,'Catgut thread',1,'left');
        K.callout(g,-10,top+150,-130,-260,'Internal layer',1,'right');
        K.label(g,'Absorbed by the body over time',0,300,eo(sp*2-.5),'center',24);
      }else{
        g.save();K.parchment(g,-400,-200,340,300,3);g.translate(-370,-50);forceps(g,K,280,.07,INK);g.restore();
        K.arrow(g,-40,-50,60,-50,eo(sp*2),1);
        [0,1].forEach(i=>{const a=eo(sp*2.5-1-i*.4);if(a<=0)return;g.save();g.globalAlpha*=a;g.translate(90,-130+i*170);K.shadow(g,150,20,150,10,.35);forceps(g,K,300,.07);g.restore();});
        g.save();g.globalAlpha*=eo(sp*2-1.5);g.strokeStyle=K.C.goldL;g.lineWidth=2;g.beginPath();g.moveTo(90,150);g.lineTo(390,150);g.moveTo(90,138);g.lineTo(90,162);g.moveTo(390,138);g.lineTo(390,162);g.stroke();g.restore();
        K.label(g,'Same shape · same use',240,200,eo(sp*2-1.5),'center',22);
        K.label(g,'Drawn once…',-230,150,eo(sp*2),'center',22);
      }
    }
  };
  function clamp01(v){return Math.max(0,Math.min(1,v));}
})();
