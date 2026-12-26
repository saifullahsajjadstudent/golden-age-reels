const CONFIG={
  episodeNumber:7,
  slug:'paper-mills',
  inventionName:'Paper Mills',
  inventionTitle:'From rags to pages',
  inventorName:'Al-Fadl ibn Yahya',
  inventorFullName:'al-Fadl ibn Yahya al-Barmaki, vizier of Harun al-Rashid',
  inventorArabic:'الفضل بن يحيى البرمكي',
  century:'8th Century',
  city:'Baghdad',
  portrait:{turban:1.2,beard:1},
  hookAncientCaption:'Baghdad · c. 794',
  problemTitle:'Skins and reeds',
  legacyCities:[
    {name:'Baghdad',lon:44.4,lat:33.3,note:'paper workshops, c. 794',align:'left',dy:36},
    {name:'Damascus',lon:36.3,lat:33.5,note:'9th c.',align:'right',dy:-14},
    {name:'Cairo',lon:31.2,lat:30.0,note:'10th c.',align:'right',dy:36},
    {name:'Fez',lon:-5.0,lat:34.0,note:'paper industry',align:'left',dy:34},
    {name:'Xàtiva',lon:-0.5,lat:39.0,note:'Spain, by 1100s',align:'left',dy:-16},
    {name:'Fabriano',lon:12.9,lat:43.3,note:'Italy, 1270s',align:'left'}
  ],
  todayLine:'Books, receipts, banknotes: still paper.',
  endCredit:'Baghdad · c. 794',
  nextTeaser:'Code-Breaking',
  outroLine:'Which invention should be No. 011?',
  shotList:[
    ['Hook','A modern notebook and pencil morph into an open hand-made paper codex.'],
    ['Person','Medallion with a scroll. "الفضل بن يحيى البرمكي", "Al-Fadl ibn Yahya", "8th Century • Baghdad", credited cautiously.'],
    ['Problem','An animal-skin parchment and a papyrus scroll side by side: slow and costly.'],
    ['Invention','(1) A wooden beater pounds linen rags into pulp in a vat. (2) A screen mould dips and lifts a wet sheet. (3) Sheets in a screw press, then drying. (4) A smooth stone burnishes the starched sheet and ink appears.'],
    ['Legacy','Baghdad, Damascus, Cairo, Fez, Xàtiva, Fabriano. A "Today" card shows the notebook.'],
    ['End','No. 007, next: Code-Breaking.']
  ],
  sources:[
    'Jonathan M. Bloom, "Paper Before Print: The History and Impact of Paper in the Islamic World" (Yale University Press, 2001).',
    'University of Victoria, "Crafts of Iraq" project: Baghdad paper makers, c. 794–95.'
  ],
  accuracyNote:"Paper was invented in China, and the reel says so. What the Islamic world did was scale it up from rags, starting in Baghdad around 794–95. The credit to al-Fadl ibn Yahya comes from later sources and some historians question it, so the voiceover says 'later sources credit'. Whether Baghdad used water power for papermaking is debated, so the reel shows hand beating and avoids calling it a water mill."
};

const EP=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);const INK='#4a2c14';
  function sheet(g,K,x,y,w,h,rot,col){g.save();g.translate(x,y);g.rotate(rot);g.fillStyle=col||K.radial(g,-w*.2,-h*.2,Math.max(w,h),[[0,'#FBF6E8'],[1,'#E6DCC2']]);g.fillRect(-w/2,-h/2,w,h);g.strokeStyle='rgba(120,100,70,.35)';g.lineWidth=1.5;g.strokeRect(-w/2,-h/2,w,h);g.restore();}
  function vat(g,K,x,y,w,h){const gr=g.createLinearGradient(x-w/2,0,x+w/2,0);gr.addColorStop(0,'#4a2e18');gr.addColorStop(.4,'#8a5a32');gr.addColorStop(1,'#3a2210');g.fillStyle=gr;g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x+w/2,y);g.lineTo(x+w/2-20,y+h);g.lineTo(x-w/2+20,y+h);g.closePath();g.fill();
    g.strokeStyle='rgba(20,10,4,.4)';g.lineWidth=4;for(let i=1;i<4;i++){g.beginPath();g.moveTo(x-w/2+5*i,y+i*h/4);g.lineTo(x+w/2-5*i,y+i*h/4);g.stroke();}
    g.fillStyle='rgba(220,226,214,.92)';K.ell(g,x,y,w/2-6,16);g.fill();}
  return{
    drawModern(g,t,K){
      K.shadow(g,0,270,250,40,.5);
      for(let i=6;i>=0;i--)sheet(g,K,8-i*3,30+i*8,380,500,-.04,i?'#ECE6D8':null);
      g.fillStyle='#2b4a5a';K.rr(g,-200,-230,400,520,10);g.globalAlpha*=.0;g.fill();g.globalAlpha=1;
      g.strokeStyle='rgba(80,120,170,.35)';g.lineWidth=2;for(let i=0;i<12;i++){g.beginPath();g.moveTo(-170,-160+i*36);g.lineTo(180,-172+i*36);g.stroke();}
      g.save();g.translate(60,-40);g.rotate(-.7);g.fillStyle='#E8B830';g.fillRect(-14,-200,28,320);g.fillStyle='#F3D9B0';g.beginPath();g.moveTo(-14,120);g.lineTo(14,120);g.lineTo(0,170);g.closePath();g.fill();g.fillStyle='#333';g.beginPath();g.moveTo(-5,155);g.lineTo(5,155);g.lineTo(0,170);g.fill();g.fillStyle='#D98A9A';g.fillRect(-14,-230,28,30);g.restore();
    },
    drawAncient(g,t,K){
      K.shadow(g,0,270,290,40,.55);
      g.fillStyle='#5a2a1a';g.beginPath();g.moveTo(-290,-200);g.lineTo(290,-200);g.lineTo(290,230);g.lineTo(-290,230);g.closePath();g.globalAlpha*=1;g.fill();
      sheet(g,K,-142,10,270,400,.02);sheet(g,K,142,10,270,400,-.02);
      g.fillStyle='rgba(0,0,0,.18)';g.fillRect(-4,-190,8,400);
      K.scribble(g,-260,-150,230,10,32,3,INK,.85);K.scribble(g,30,-150,230,10,32,6,INK,.85);
      g.strokeStyle='#8a2a20';g.lineWidth=3;g.beginPath();g.moveTo(-250,-170);g.lineTo(-40,-170);g.moveTo(40,-170);g.lineTo(250,-170);g.stroke();
    },
    drawProp(g,t,K){g.save();g.rotate(-.3);g.fillStyle='#EFE4C8';g.fillRect(-40,-30,80,60);g.fillStyle='#C9B48A';g.beginPath();g.ellipse(-40,0,10,30,0,0,7);g.fill();g.beginPath();g.ellipse(40,0,10,30,0,0,7);g.fill();g.strokeStyle=INK;g.lineWidth=1.5;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-28,-18+i*12);g.lineTo(28,-18+i*12);g.stroke();}g.restore();},
    drawProblem(g,lt,K){
      g.save();g.translate(-200,0);g.rotate(-.05);g.fillStyle=K.radial(g,0,0,220,[[0,'#EADBB8'],[1,'#B89A68']]);g.beginPath();
      const pts=[[-150,-210],[-60,-240],[60,-235],[150,-200],[175,-60],[160,90],[180,200],[60,240],[-70,235],[-170,190],[-150,40],[-185,-80]];pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.strokeStyle='rgba(110,80,40,.5)';g.lineWidth=2;g.stroke();K.scribble(g,-110,-150,220,8,36,2,INK,.6);g.restore();
      g.save();g.translate(220,0);g.fillStyle=K.radial(g,0,0,260,[[0,'#D8C48E'],[1,'#9C8650']]);g.fillRect(-120,-200,240,380);
      g.strokeStyle='rgba(90,70,30,.35)';g.lineWidth=2;for(let i=0;i<14;i++){g.beginPath();g.moveTo(-120+i*18,-200);g.lineTo(-120+i*18,180);g.stroke();}for(let i=0;i<20;i++){g.beginPath();g.moveTo(-120,-200+i*19);g.lineTo(120,-200+i*19);g.globalAlpha=.5;g.stroke();g.globalAlpha=1;}
      const rg=g.createLinearGradient(0,-30,0,30);rg.addColorStop(0,'#7a5a2a');rg.addColorStop(.5,'#D8C48E');rg.addColorStop(1,'#6a4a1a');g.fillStyle=rg;K.rr(g,-140,170,280,40,20);g.fill();g.restore();
      K.label(g,'Parchment · animal skin',-200,285,.95,'center',22);K.label(g,'Papyrus · Egypt only',220,285,.95,'center',22);
    },
    drawInvention(g,step,sp,lt,K){
      if(step===0){
        vat(g,K,0,80,520,220);
        const R=K.rng(4);g.strokeStyle='rgba(230,225,210,.9)';g.lineWidth=3;for(let i=0;i<40;i++){const x=(R()-.5)*440,y=80+(R()-.3)*14;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+10,y-6,x+22,y+(R()-.5)*6);g.stroke();}
        const up=Math.abs(Math.sin(lt*4.5));g.save();g.translate(0,-40-up*120);g.fillStyle='#7a5232';g.fillRect(-14,-260,28,260);const bg=g.createLinearGradient(-60,0,60,0);bg.addColorStop(0,'#5a3a20');bg.addColorStop(.5,'#9a6a3a');bg.addColorStop(1,'#4a2a10');g.fillStyle=bg;K.rr(g,-70,-10,140,70,14);g.fill();g.restore();
        if(up<.15){g.fillStyle='rgba(240,240,230,.8)';for(let i=0;i<8;i++){g.beginPath();g.arc((i-3.5)*30,60-((i*37)%30),4,0,7);g.fill();}}
        K.callout(g,-150,80,-300,-280,'Linen rags',eo(sp*3),'left');K.callout(g,60,30,170,-280,'Beaten to pulp',eo(sp*3-.6),'left');
      }else if(step===1){
        vat(g,K,0,150,560,200);
        const lift=eo((sp-.15)*2.2);const y=150-lift*260;const tilt=(1-lift)*.0;
        g.save();g.translate(0,y);g.rotate(tilt);g.fillStyle='#7a5232';g.fillRect(-200,-14,400,28);g.fillRect(-200,-14,16,28);g.strokeStyle='#5a3a20';g.lineWidth=12;g.strokeRect(-200,-20,400,40);
        g.fillStyle=`rgba(245,240,228,${.5+.5*lift})`;g.fillRect(-188,-12,376,24);g.strokeStyle='rgba(90,60,30,.4)';g.lineWidth=1;for(let i=0;i<30;i++){g.beginPath();g.moveTo(-188+i*13,-12);g.lineTo(-188+i*13,12);g.stroke();}g.restore();
        if(lift>.2){g.fillStyle='rgba(170,215,235,.9)';for(let i=0;i<10;i++){const ph=(lt*2+i*.17)%1;g.beginPath();g.arc(-170+i*38,y+24+ph*(150-y),4,0,7);g.fill();}}
        K.callout(g,-120,y,-280,-300,'Screen mould',eo(sp*3),'left');K.callout(g,100,y,150,-300,'Thin wet sheet',eo(sp*3-.8),'left');
      }else if(step===2){
        g.fillStyle='#5a3a20';g.fillRect(-380,-260,30,500);g.fillRect(-120,-260,30,500);g.fillRect(-380,-260,290,30);
        g.save();const sc=(lt*2)%(Math.PI*2);g.fillStyle=K.brass(g,-250,0,-210,0);g.fillRect(-248,-230,24,200-30*eo(sp*2));g.restore();
        const ph=eo(sp*2);g.fillStyle='#7a5232';g.fillRect(-350,-30+ph*60-30,230,30);
        for(let i=0;i<8;i++)sheet(g,K,-235,180-i*14,220,12,0);
        g.fillStyle='rgba(170,215,235,.8)';for(let i=0;i<6;i++){const p=(lt*1.6+i/6)%1;g.beginPath();g.arc(-340+i*42,200+p*40,4,0,7);g.fill();}
        g.strokeStyle='rgba(217,201,163,.7)';g.lineWidth=2;g.beginPath();g.moveTo(-20,-200);g.quadraticCurveTo(190,-170,400,-200);g.stroke();
        [[40,-185],[150,-176],[260,-176],[370,-190]].forEach(([x,y],i)=>{const a=eo(sp*3-i*.3);if(a<=0)return;g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(Math.sin(lt*2+i)*.04);sheet(g,K,0,110,100,200,0);g.fillStyle='#8a6a3a';g.fillRect(-6,0,12,14);g.restore();});
        K.callout(g,-235,60,-300,-310,'Screw press',1,'left');K.callout(g,200,-60,120,-310,'Dried in air',eo(sp*3-.6),'left');
      }else{
        sheet(g,K,0,40,560,420,-.03);
        const R=K.rng(2);const sx=Math.sin(lt*5)*160,sy=Math.cos(lt*3.2)*60;
        g.save();g.globalCompositeOperation='lighter';g.fillStyle=K.radial(g,sx,40+sy,160,[[0,'rgba(255,250,230,.35)'],[1,'rgba(255,250,230,0)']]);g.fillRect(-280,-170,560,420);g.restore();
        K.shadow(g,sx+10,40+sy+40,90,20,.5);g.fillStyle=K.radial(g,sx-20,40+sy-20,90,[[0,'#d9e0e4'],[.6,'#7d8a92'],[1,'#3a4248']]);g.beginPath();g.ellipse(sx,40+sy,80,52,-.2,0,7);g.fill();
        const w=eo(sp*2-.6);if(w>0){g.save();g.beginPath();g.rect(-240,-140,480*w,380);g.clip();K.scribble(g,-240,-120,480,7,44,9,'#1a1208',.95);g.restore();}
        K.callout(g,-200,-100,-300,-300,'Starch coat',eo(sp*3),'left');K.callout(g,sx,40+sy,150,-300,'Polishing stone',eo(sp*3-.5),'left');
      }
    }
  };
})();
