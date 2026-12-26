const CONFIG={
  episodeNumber:1,
  slug:'coffee',
  inventionName:'Coffee',
  inventionTitle:'From berry to brew',
  inventorName:'Al-Dhabhani',
  inventorFullName:"Muhammad ibn Sa'id al-Dhabhani",
  inventorArabic:'محمد بن سعيد الذبحاني',
  century:'15th Century',
  city:'Aden, Yemen',
  portrait:{turban:1.05,beard:1},
  hookLine:'You drink this *every morning.* Its earliest records come from *Yemen,* over 500 years ago.',
  hookAncientCaption:'Yemen · 15th century',
  humanLine:'A scholar of Aden. Later chroniclers credit him with spreading the coffee drink among Sufi circles, who drank it to stay awake through night devotions.',
  problemTitle:'A wild berry, no drink',
  problem:'Coffee grew wild in the Ethiopian highlands. Its berries were known, but there is no reliable record of a brewed coffee drink before 15th-century Yemen.',
  howItWorksSteps:[
    'Pick the ripe red cherries and dry out the seeds inside',
    'Roast the green seeds in a pan until dark and fragrant',
    'Grind the roasted beans to a fine powder',
    'Boil in water and pour into small cups: qahwa'
  ],
  legacyCities:[
    {name:'Aden',lon:45.0,lat:12.8,note:'15th c.',align:'left'},
    {name:'Mecca',lon:39.8,lat:21.4,note:'c. 1500',align:'right'},
    {name:'Cairo',lon:31.2,lat:30.0,note:'early 1500s',align:'right'},
    {name:'Istanbul',lon:29.0,lat:41.0,note:'1550s',align:'left'},
    {name:'Venice',lon:12.3,lat:45.4,note:'1600s',align:'right'},
    {name:'London',lon:-0.1,lat:51.5,note:'1650s',align:'left'}
  ],
  todayLine:'One of the most popular drinks on Earth.',
  endCredit:'Al-Dhabhani · Aden · 15th century',
  nextTeaser:'The Camera Obscura',
  outroLine:'Which invention should be No. 006?',
  shotList:[
    ['0:00–0:02','Gold dust rises, the 8-point star draws itself, "1001 INVENTIONS" and the title "Coffee" fade in.'],
    ['0:02–0:06','HOOK. Text: "You drink this every morning…". A modern white cup with steam sits on a museum plinth, then a gold sweep morphs it into a Yemeni clay coffee pot and cup.'],
    ['0:06–0:12','PERSON. Gold medallion silhouette with a small cup. Arabic name in Amiri gold, "Al-Dhabhani", "15th Century • Aden, Yemen", one human line.'],
    ['0:12–0:17','PROBLEM. A wild coffee branch with red cherries in the Ethiopian highlands, with a gold question mark. There is no drink yet.'],
    ['0:17–0:29','INVENTION. Four animated steps: cherries to green seeds, roasting in an iron pan over flame (beans shift green to brown), grinding in a brass mortar, pouring qahwa into a small cup.'],
    ['0:29–0:35','LEGACY. Dotted route on a parchment map: Aden, Mecca, Cairo, Istanbul, Venice, London. A "Today" card shows the modern cup.'],
    ['0:35–0:38','END CARD. "1001 INVENTIONS • No. 001", "Coffee", next: The Camera Obscura.'],
    ['0:38–0:40','OUTRO. "Which invention should be No. 006? Comment below." The gold frame closes to a star.']
  ],
  sources:[
    'Ralph S. Hattox, "Coffee and Coffeehouses: The Origins of a Social Beverage in the Medieval Near East" (University of Washington Press, 1985).',
    'Mark Pendergrast, "Uncommon Grounds: The History of Coffee and How It Transformed Our World" (Basic Books, 1999; rev. 2010).'
  ],
  accuracyNote:"The credit to al-Dhabhani comes from a 16th-century account by al-Jaziri, so the reel says 'chroniclers credit'. The Kaldi goat-herder story is first recorded in 1671 and is treated as legend, so it is left out. The brief's '1,100 years ago' was changed: the reliable evidence for brewed coffee starts in mid-15th-century Yemen."
};

const EP=(()=>{
  const mix=(a,b,t)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=p(a),B=p(b);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`;};
  function cherry(g,K,x,y,r,ripe=1){g.fillStyle=K.radial(g,x,y,r,[[0,ripe?'#ef6a55':'#c7c35a'],[.6,ripe?'#a3201a':'#7f8a2e'],[1,ripe?'#4a0a08':'#3c4314']],x-r*.35,y-r*.35);g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(x-r*.35,y-r*.4,r*.25,r*.15,-.6,0,7);g.fill();}
  function bean(g,x,y,rot,col,s=1){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle=K0.radial(g,0,0,18,[[0,col.hi],[1,col.lo]],-5,-5);g.beginPath();g.ellipse(0,0,17,12,0,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=2.5;g.beginPath();g.moveTo(-13,0);g.bezierCurveTo(-4,-4,4,4,13,0);g.stroke();g.restore();}
  let K0;
  function leaf(g,K,x,y,ang,len){g.save();g.translate(x,y);g.rotate(ang);const gr=g.createLinearGradient(0,-len*.2,0,len*.2);gr.addColorStop(0,'#4f7d45');gr.addColorStop(1,'#1d3d22');g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(len*.5,-len*.28,len,0);g.quadraticCurveTo(len*.5,len*.28,0,0);g.fill();g.strokeStyle='rgba(200,220,170,.35)';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(len*.95,0);g.stroke();g.restore();}
  function finjan(g,K,x,y,s,t,steam){g.save();g.translate(x,y);g.scale(s,s);K.shadow(g,0,60,90,16,.45);g.fillStyle=K.radial(g,-20,0,110,[[0,'#e0a06c'],[.6,'#9a5530'],[1,'#4d2414']],-30,-10);g.beginPath();g.moveTo(-80,-30);g.bezierCurveTo(-78,30,-50,58,0,60);g.bezierCurveTo(50,58,78,30,80,-30);g.closePath();g.fill();g.fillStyle='#b56f42';K.ell(g,0,-30,80,18);g.fill();g.fillStyle=K.radial(g,-10,-32,70,[[0,'#7a4a26'],[1,'#2a160b']]);K.ell(g,0,-28,70,13);g.fill();g.strokeStyle='rgba(60,25,10,.35)';g.lineWidth=3;g.beginPath();g.moveTo(-70,5);g.quadraticCurveTo(0,22,70,5);g.stroke();if(steam)K.steam(g,0,-50,t,.5,2,110);g.restore();}
  function pot(g,K,t,steam=true){
    const clay=g.createLinearGradient(-170,0,170,0);clay.addColorStop(0,'#5a2a16');clay.addColorStop(.3,'#c47b4b');clay.addColorStop(.55,'#a65d34');clay.addColorStop(1,'#3f1c0e');
    g.lineCap='round';g.strokeStyle=clay;g.lineWidth=30;g.beginPath();g.moveTo(52,-120);g.bezierCurveTo(250,-140,250,40,150,80);g.stroke();
    g.fillStyle=clay;g.beginPath();g.moveTo(-118,10);g.quadraticCurveTo(-200,-40,-262,-130);g.lineTo(-244,-146);g.quadraticCurveTo(-180,-90,-100,-36);g.closePath();g.fill();
    g.fillStyle=K.radial(g,0,110,180,[[0,'#d8925e'],[.55,'#a35a32'],[1,'#3e1c0f']],-70,30);g.beginPath();g.ellipse(0,110,172,162,0,0,7);g.fill();
    g.fillStyle=clay;g.beginPath();g.moveTo(-64,-20);g.bezierCurveTo(-48,-90,-46,-150,-64,-192);g.lineTo(64,-192);g.bezierCurveTo(46,-150,48,-90,64,-20);g.closePath();g.fill();
    g.fillStyle='#c98455';K.ell(g,0,-192,66,17);g.fill();g.fillStyle='#2a1209';K.ell(g,0,-190,50,11);g.fill();
    g.strokeStyle='rgba(50,20,8,.45)';g.lineWidth=3;g.beginPath();for(let i=0;i<=16;i++){const x=-150+i*18.75;const y=70+(i%2?16:0)+Math.pow(x/170,2)*-10;i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();
    g.fillStyle='rgba(50,20,8,.4)';for(let i=0;i<9;i++){g.beginPath();g.arc(-120+i*30,118+Math.pow((-120+i*30)/170,2)*-12,4,0,7);g.fill();}
    g.fillStyle=K.radial(g,-70,40,110,[[0,'rgba(255,230,200,.35)'],[1,'rgba(255,230,200,0)']]);g.beginPath();g.ellipse(0,110,172,162,0,0,7);g.fill();
    if(steam)K.steam(g,-256,-150,t,.45,2,120);
  }
  return{
    drawModern(g,t,K){K0=K;
      K.shadow(g,0,268,270,42,.5);
      g.fillStyle=K.radial(g,0,250,280,[[0,'#ffffff'],[.65,'#ebe6dc'],[1,'#a9a294']],-80,225);K.ell(g,0,250,252,60);g.fill();
      g.fillStyle='rgba(0,0,0,.1)';K.ell(g,0,246,150,30);g.fill();
      const hg=g.createLinearGradient(150,0,260,0);hg.addColorStop(0,'#d9d3c8');hg.addColorStop(.5,'#ffffff');hg.addColorStop(1,'#9d968a');
      g.strokeStyle=hg;g.lineWidth=26;g.beginPath();g.ellipse(178,70,62,74,0,-1.35,1.35);g.stroke();
      const bg=g.createLinearGradient(-172,0,172,0);bg.addColorStop(0,'#bfb8aa');bg.addColorStop(.22,'#ffffff');bg.addColorStop(.6,'#efeae0');bg.addColorStop(1,'#99917f');
      g.fillStyle=bg;g.beginPath();g.moveTo(-172,-40);g.bezierCurveTo(-168,110,-132,215,-80,238);g.lineTo(80,238);g.bezierCurveTo(132,215,168,110,172,-40);g.closePath();g.fill();
      g.fillStyle='#f8f5ef';K.ell(g,0,-40,172,42);g.fill();
      g.fillStyle=K.radial(g,0,-36,152,[[0,'#c7905e'],[.35,'#82502a'],[1,'#341b0e']],-40,-46);K.ell(g,0,-36,152,33);g.fill();
      g.strokeStyle='rgba(235,200,150,.45)';g.lineWidth=3;g.beginPath();g.ellipse(-10,-38,60,11,0,.4,5.6);g.stroke();
      g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.moveTo(-140,-10);g.bezierCurveTo(-136,80,-112,160,-86,196);g.lineTo(-104,186);g.bezierCurveTo(-130,150,-150,80,-152,-12);g.closePath();g.fill();
      K.steam(g,0,-80,t,.55,3,230);
    },
    drawAncient(g,t,K){K0=K;K.shadow(g,40,272,270,42,.55);pot(g,K,t);finjan(g,K,205,225,.75,t,false);},
    drawProp(g,t,K){K0=K;finjan(g,K,0,0,.55,t,true);},
    drawProblem(g,lt,K){K0=K;
      g.fillStyle='rgba(217,201,163,.07)';g.beginPath();g.moveTo(-460,330);g.lineTo(-460,170);g.quadraticCurveTo(-300,60,-140,150);g.quadraticCurveTo(40,40,200,140);g.quadraticCurveTo(340,60,460,120);g.lineTo(460,330);g.fill();
      g.fillStyle='rgba(217,201,163,.05)';g.beginPath();g.moveTo(-460,330);g.lineTo(-460,240);g.quadraticCurveTo(-220,150,0,230);g.quadraticCurveTo(220,170,460,230);g.lineTo(460,330);g.fill();
      g.save();g.rotate(Math.sin(lt*1.3)*.015);
      const br=g.createLinearGradient(0,-200,0,200);br.addColorStop(0,'#7a5a3a');br.addColorStop(1,'#3a2614');g.strokeStyle=br;g.lineCap='round';g.lineWidth=16;g.beginPath();g.moveTo(-430,230);g.bezierCurveTo(-200,120,60,40,390,-170);g.stroke();
      const nodes=[[-300,160],[-150,104],[0,58],[150,-14],[290,-104]];
      nodes.forEach((n,i)=>{leaf(g,K,n[0],n[1],-1.9+i*.08,150);leaf(g,K,n[0],n[1],.45+i*.06,140);});
      const R=K.rng(4);nodes.forEach((n,i)=>{for(let k=0;k<6;k++){const a=R()*6.28,d=R()*26;cherry(g,K,n[0]+Math.cos(a)*d,n[1]+12+Math.sin(a)*d*.6,19+R()*5,!(i===4&&k<3));}});
      g.restore();
      const p=.5+.5*Math.sin(lt*2.4);K.text(g,'?',330,150,{font:`700 190px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*p});
      K.label(g,'Wild coffee · Ethiopian highlands',0,290,.9,'center',24);
    },
    drawInvention(g,step,sp,lt,K){K0=K;
      const G={hi:'#c4cf8c',lo:'#6d7a3c'};
      if(step===0){
        const R=K.rng(9);for(let i=0;i<14;i++){cherry(g,K,-230+(R()-.5)*170,40+(R()-.5)*110,26,1);}
        K.arrow(g,-80,40,80,40,eo2(sp*2),1);
        const R2=K.rng(5);for(let i=0;i<14;i++){const a=eo2(clamp2(sp*2-.6+i*.03));if(a>0){g.save();g.globalAlpha*=a;bean(g,230+(R2()-.5)*170,40+(R2()-.5)*100,R2()*6,G,1.3);g.restore();}}
        K.callout(g,-230,-30,-380,-200,'Ripe cherries',eo2(sp*3),'left');
        K.callout(g,230,-20,120,-200,'Green seeds',eo2(clamp2(sp*3-1)),'left');
        K.label(g,'Dry · split · remove the seeds',0,270,eo2(clamp2(sp*3-1.4)),'center',24);
      }else if(step===1){
        for(let i=-2;i<=2;i++)K.flame(g,i*70,215,48,lt+i,1);
        K.glow(g,0,190,260,.6,'255,150,60');
        g.lineCap='round';g.strokeStyle=K.steel(g,0,30,0,60);g.lineWidth=20;g.beginPath();g.moveTo(220,50);g.lineTo(420,0);g.stroke();
        g.fillStyle=K.radial(g,-40,40,260,[[0,'#5d5650'],[.7,'#2c2826'],[1,'#121010']]);K.ell(g,0,70,250,72);g.fill();
        g.fillStyle='#1c1917';K.ell(g,0,50,226,56);g.fill();
        const c={hi:mix('#c4cf8c','#a86a3a',clamp2(sp*1.6)),lo:mix('#6d7a3c','#3a1d0c',clamp2(sp*1.4))};
        const R=K.rng(3);for(let i=0;i<30;i++){const a=R()*6.28,d=Math.sqrt(R());bean(g,Math.cos(a)*d*190+Math.sin(lt*7+i)*2,50+Math.sin(a)*d*42+Math.cos(lt*6+i)*2,R()*6,c,1.05);}
        K.steam(g,-60,10,lt,.35*sp,3,200);
        K.callout(g,-180,40,-260,-210,'Iron pan over fire',1,'left');
        K.callout(g,80,40,160,-210,sp<.5?'Green…':'…roasted brown',1,'left');
      }else if(step===2){
        const y=Math.abs(Math.sin(lt*4.2))*-70;
        g.save();g.translate(30+y*-.3,-80+y);g.rotate(.42);g.fillStyle=K.brass(g,-22,0,22,0);K.rr(g,-22,-230,44,250,22);g.fill();g.fillStyle=K.brass(g,-34,0,34,0);g.beginPath();g.ellipse(0,20,34,40,0,0,7);g.fill();g.restore();
        K.shadow(g,0,250,230,34,.5);
        g.fillStyle=K.brass(g,-200,0,200,0);g.beginPath();g.moveTo(-200,40);g.bezierCurveTo(-190,200,-120,240,0,242);g.bezierCurveTo(120,240,190,200,200,40);g.closePath();g.fill();
        g.fillStyle=K.brass(g,-210,0,210,0);K.ell(g,0,40,206,46);g.fill();g.fillStyle='#3b2410';K.ell(g,0,44,182,36);g.fill();
        g.fillStyle=K.radial(g,0,40,170,[[0,'#8a5a32'],[1,'#3a1d0c']]);g.beginPath();g.ellipse(0,52,160,26,0,Math.PI,0);g.fill();
        g.strokeStyle='rgba(80,50,10,.5)';g.lineWidth=3;g.beginPath();g.moveTo(-190,110);g.quadraticCurveTo(0,150,190,110);g.stroke();g.beginPath();g.moveTo(-170,170);g.quadraticCurveTo(0,205,170,170);g.stroke();
        const R=K.rng(8);g.fillStyle='rgba(120,80,45,.8)';for(let i=0;i<18;i++){const ph=(lt*1.5+R())%1;g.globalAlpha=(1-ph)*.8;g.beginPath();g.arc((R()-.5)*240,30-ph*120,2+R()*3,0,7);g.fill();}g.globalAlpha=1;
        K.callout(g,-150,180,-280,-150,'Brass mortar',1,'left');
        K.callout(g,60,40,190,-200,'Fine powder',1,'left');
      }else{
        g.save();g.translate(-150,-20);g.rotate(.42);g.scale(-.62,.62);pot(g,K,lt,false);g.restore();
        const lx=262*.62,ly=-130*.62,sx=-150+lx*Math.cos(.42)-ly*Math.sin(.42),sy=-20+lx*Math.sin(.42)+ly*Math.cos(.42);
        finjan(g,K,190,230,1.05,lt,true);
        g.strokeStyle='#4a2613';g.lineWidth=9;g.lineCap='round';g.beginPath();const pp=eo2(clamp2(sp*3));g.moveTo(sx,sy);const ex=185,ey=200;g.quadraticCurveTo(ex,sy,lerp2(sx,ex,pp),lerp2(sy,ey,pp*pp));g.stroke();
        K.callout(g,-150,60,-290,-220,'Boiled in water',1,'left');
        K.callout(g,190,200,240,-130,'Qahwa',1,'left');
      }
    }
  };
  function eo2(t){t=Math.max(0,Math.min(1,t));return 1-Math.pow(1-t,3);}function clamp2(v){return Math.max(0,Math.min(1,v));}function lerp2(a,b,t){return a+(b-a)*t;}
})();
