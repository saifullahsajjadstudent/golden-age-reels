const CONFIG={
  episodeNumber:8,
  slug:'code-breaking',
  inventionName:'Code-Breaking',
  inventionTitle:'Counting cracks codes',
  inventorName:'Al-Kindi',
  inventorFullName:"Abu Yusuf Ya'qub ibn Ishaq al-Kindi",
  inventorArabic:'أبو يوسف يعقوب الكندي',
  century:'9th Century',
  city:'Baghdad',
  portrait:{turban:1,beard:1.2},
  hookAncientCaption:'Baghdad · c. 850',
  problemTitle:'Swap every letter',
  legacyCities:[
    {name:'Baghdad',lon:44.4,lat:33.3,note:'first known treatise, c. 850',align:'right',dy:-14},
    {name:'Istanbul',lon:29.0,lat:41.0,note:'manuscript found, 1987',align:'left',dy:-18},
    {name:'Rome',lon:12.5,lat:41.9,note:'Alberti on ciphers, 1467',align:'right',dy:36},
    {name:'London',lon:-0.1,lat:51.5,note:'Babington plot cracked, 1586',align:'left'}
  ],
  todayLine:'Codebreakers still start by counting letters.',
  endCredit:'Al-Kindi · Baghdad · 9th century',
  nextTeaser:'The World Map',
  outroLine:'Which invention should be No. 011?',
  shotList:[
    ['Hook','A phone with a glowing padlock morphs into a manuscript page with a letter-frequency table.'],
    ['Person','Medallion with a key. "أبو يوسف يعقوب الكندي", "Al-Kindi", "9th Century • Baghdad".'],
    ['Problem','A scroll of strange symbols with a question mark: it looks unbreakable.'],
    ['Invention','(1) The ciphertext types out symbol by symbol. (2) Gold bars count each symbol. (3) The top symbols snap to E and T. (4) The rest fill in: THE TREASURE IS UNDER THE PALM TREE.'],
    ['Legacy','Baghdad, Istanbul (manuscript found, 1987), Rome (Alberti, 1467), London (Babington plot, 1586).'],
    ['End','No. 008, next: The World Map.']
  ],
  sources:[
    'Ibrahim A. Al-Kadi, "Origins of Cryptology: The Arab Contributions", Cryptologia 16(2), 1992.',
    'Simon Singh, "The Code Book: The Secret History of Codes and Code-breaking" (Fourth Estate, 1999), chapter 1 on al-Kindi and the Babington plot.'
  ],
  accuracyNote:"Al-Kindi's treatise on deciphering cryptographic messages contains the oldest known description of frequency analysis. That is a claim about surviving records, so it's phrased as 'first known'. The example message is illustrative: a message this short only roughly follows real letter frequencies."
};

const EP=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);const INK='#4a2c14';
  const MSG=['THE TREASURE IS','UNDER THE PALM TREE'];
  const GL='ΔЖΨΩΞΦλЮЯБΠΣЂ'.split('');const LET='ETRHUASIDNPLM'.split('');
  const MAP={};LET.forEach((l,i)=>MAP[l]=GL[i]);
  const cnt={};MSG.join('').replace(/ /g,'').split('').forEach(c=>cnt[c]=(cnt[c]||0)+1);
  const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]||LET.indexOf(a)-LET.indexOf(b)).slice(0,6);
  function text(g,K,known,reveal,lt,y0){
    MSG.forEach((ln,li)=>{const cw=44;const x0=-ln.length*cw/2;let k=0;ln.split('').forEach((c,i)=>{const x=x0+i*cw+cw/2,y=y0+li*90;if(c===' ')return;
      const idx=MSG.slice(0,li).join('').length+i;const vis=cl((reveal-idx*.02)*1);if(vis<=0)return;
      g.save();g.globalAlpha*=vis;g.fillStyle='rgba(245,239,224,.06)';K.rr(g,x-19,y-40,38,56,6);g.fill();g.strokeStyle='rgba(232,199,102,.35)';g.lineWidth=1.5;g.stroke();g.restore();
      const kp=known(c);if(kp>0){K.text(g,c,x,y,{font:`700 36px ${K.F.in}`,color:K.C.goldL,a:vis*kp});}
      if(kp<1)K.text(g,MAP[c],x,y,{font:`600 34px ${K.F.in}`,color:K.C.ivory,a:vis*(1-kp)});});});
  }
  function lock(g,K,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=K.gold(g,-40,-90,40,0);g.lineWidth=16;g.beginPath();g.arc(0,-40,40,Math.PI,0);g.lineTo(40,0);g.moveTo(-40,0);g.lineTo(-40,-40);g.stroke();g.fillStyle=K.gold(g,-60,0,60,90);K.rr(g,-62,-6,124,96,14);g.fill();g.fillStyle='#2a1a08';g.beginPath();g.arc(0,32,12,0,7);g.fill();g.fillRect(-5,32,10,26);g.restore();}
  return{
    drawModern(g,t,K){K.shadow(g,20,285,230,40,.5);g.fillStyle='#16181b';K.rr(g,-160,-290,320,570,50);g.fill();g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=3;g.stroke();
      g.save();K.rr(g,-146,-276,292,542,40);g.clip();g.fillStyle=K.radial(g,0,-40,320,[[0,'#16404a'],[1,'#07181c']]);g.fillRect(-150,-280,300,560);
      K.glow(g,0,-40,170,.6+.2*Math.sin(t*3));lock(g,K,0,-60,1.1);
      K.text(g,'Encrypted',0,110,{font:`600 30px ${K.F.in}`,color:'#d9efe9'});
      g.fillStyle='rgba(255,255,255,.12)';K.rr(g,-110,150,220,50,25);g.fill();K.text(g,'••••••',0,184,{font:`700 30px ${K.F.in}`,color:'#d9efe9'});g.restore();},
    drawAncient(g,t,K){g.save();g.rotate(.02);K.parchment(g,-260,-280,520,560,21);K.scribble(g,-220,-235,440,3,30,7,INK,.8);
      const ls='ابتثجحخدذرسشص'.split('');for(let i=0;i<8;i++){const y=-120+i*46;K.text(g,ls[i],-150,y,{font:`700 34px ${K.F.ar}`,color:INK});g.fillStyle='rgba(74,44,20,.75)';g.fillRect(-110,y-18,(9-i)*30,14);}
      g.strokeStyle='rgba(138,42,32,.8)';g.lineWidth=2.5;g.strokeRect(-190,-150,410,370);g.restore();},
    drawProp(g,t,K){g.save();g.rotate(-.6);g.strokeStyle=K.gold(g,-40,-40,40,40);g.lineWidth=7;g.beginPath();g.arc(-22,0,18,0,7);g.stroke();g.beginPath();g.moveTo(-4,0);g.lineTo(46,0);g.lineTo(46,14);g.moveTo(34,0);g.lineTo(34,10);g.stroke();g.restore();},
    drawProblem(g,lt,K){
      g.fillStyle=K.radial(g,0,0,420,[[0,'#E7DABA'],[1,'#A88C5C']]);g.fillRect(-300,-220,600,420);
      ['t','b'].forEach((s,i)=>{const yy=i?200:-220;const gr=g.createLinearGradient(0,yy-22,0,yy+22);gr.addColorStop(0,'#8a6a3a');gr.addColorStop(.5,'#e3d0a4');gr.addColorStop(1,'#7a5a2a');g.fillStyle=gr;K.rr(g,-320,yy-22,640,44,22);g.fill();});
      const R=K.rng(3);for(let r=0;r<6;r++)for(let c=0;c<11;c++){K.text(g,GL[Math.floor(R()*GL.length)],-250+c*50,-140+r*58,{font:`600 36px ${K.F.in}`,color:INK});}
      const p=.5+.5*Math.sin(lt*2.4);K.text(g,'?',370,60,{font:`700 160px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*p});
      K.label(g,'Looks unbreakable without the key',0,290,.95,'center',24);
    },
    drawInvention(g,step,sp,lt,K){
      if(step===0){text(g,K,()=>0,sp*60,lt,-60);K.label(g,'Ciphertext',0,-230,eo(sp*3),'center',26);K.label(g,'Same letter → same symbol',0,200,eo(sp*3-1.2),'center',22);}
      else if(step===1||step===2){
        if(step===2){text(g,K,c=>c==='E'||c==='T'?eo(sp*2.5-.4):0,99,lt,-280);}
        const by=step===1?140:190,bh=step===1?300:150;const bw=110;
        top.forEach((l,i)=>{const x=-330+i*132;const h=bh*cnt[l]/cnt[top[0]]*(step===1?eo(sp*2.2-i*.12):1);
          g.fillStyle=i<2?K.gold(g,0,by-h,0,by):'rgba(245,239,224,.35)';K.rr(g,x-bw/2,by-h,bw,h,8);g.fill();
          K.text(g,MAP[l],x,by+46,{font:`600 38px ${K.F.in}`,color:K.C.ivory});
          K.text(g,String(cnt[l]),x,by-h-14,{font:`700 30px ${K.F.cz}`,color:K.C.goldL,a:step===1?eo(sp*2.2-i*.12):1});
          if(step===2&&i<2){const a=eo(sp*2.5-i*.3);K.text(g,['E','T'][i],x,by+96,{font:`700 40px ${K.F.in}`,color:K.C.goldL,a});K.arrow(g,x,by+58,x,by+66,a,0);}});
        if(step===1)K.label(g,'Count each symbol',0,-260,eo(sp*3),'center',26);
        else K.label(g,'Most common in English: E, then T',0,350,eo(sp*3-.5),'center',22);
      }else{const n=MSG.join('').replace(/ /g,'').length;const order='ETRHUASIDNPLM';text(g,K,c=>{const r=order.indexOf(c);return c==='E'||c==='T'?1:eo(sp*3-.3-r*.15);},99,lt,-80);
        const done=eo(sp*3-2.2);K.glow(g,0,-40,320,done*.6);K.label(g,'Message revealed',0,200,done,'center',28);}
    }
  };
})();
