const CONFIG={
  episodeNumber:2,
  slug:'camera-obscura',
  inventionName:'The Camera Obscura',
  inventionTitle:'Light in a dark room',
  inventorName:'Ibn al-Haytham',
  inventorFullName:'Abu Ali al-Hasan ibn al-Hasan ibn al-Haytham',
  inventorArabic:'ابن الهيثم',
  century:'11th Century',
  city:'Cairo',
  portrait:{turban:1,beard:1.2},
  hookLine:'Every photo you take relies on *one idea.* It was studied in a *dark room in Cairo,* about 1,000 years ago.',
  hookAncientCaption:'Cairo · 11th century',
  humanLine:'Born in Basra, he wrote his Book of Optics in Cairo, and insisted that every claim about light be tested by experiment.',
  problemTitle:'How do we see?',
  problem:'Many Greek thinkers said sight worked by rays shooting OUT of the eye. The pinhole effect had been noticed in China and Greece, but never fully explained.',
  howItWorksSteps:[
    'Darken a room and open one tiny hole in the wall',
    'Light travels in straight lines from every point outside',
    'The rays cross at the hole, so the image lands upside down',
    'Several lamps give several spots. Cover one and its spot vanishes'
  ],
  legacyCities:[
    {name:'Cairo',lon:31.2,lat:30.0,note:'Book of Optics, c. 1011–1021',align:'right'},
    {name:'Toledo',lon:-4.0,lat:39.9,note:'Latin translation, c. 1200',align:'left',dy:30},
    {name:'Oxford',lon:-1.3,lat:51.8,note:'Roger Bacon, 1260s',align:'left'},
    {name:'Prague',lon:14.4,lat:50.1,note:'Kepler, 1604',align:'left'}
  ],
  todayLine:'Every phone camera uses the same principle.',
  endCredit:'Ibn al-Haytham · Cairo · 11th century',
  nextTeaser:'Surgical Instruments',
  outroLine:'Which invention should be No. 006?',
  shotList:[
    ['0:00–0:02','Gold dust, star logo, title "The Camera Obscura".'],
    ['0:02–0:06','HOOK. A modern phone camera morphs into a wooden dark box with a glowing pinhole.'],
    ['0:06–0:12','PERSON. Medallion silhouette holding a lens. "ابن الهيثم", "Ibn al-Haytham", "11th Century • Cairo".'],
    ['0:12–0:17','PROBLEM. An eye shooting burgundy rays outward: the old emission idea, with a question mark.'],
    ['0:17–0:29','INVENTION. A cross-section of a dark room. The room darkens, straight rays travel from a palm tree, cross at the pinhole and form an upside-down image. Then three lamps make three spots, and covering one makes its spot vanish.'],
    ['0:29–0:35','LEGACY. Route: Cairo, Toledo (Latin translation, c. 1200), Oxford (Roger Bacon), Prague (Kepler, 1604). A "Today" card shows a phone camera.'],
    ['0:35–0:38','END CARD. No. 002, next: Surgical Instruments.'],
    ['0:38–0:40','OUTRO. Comment prompt, frame closes.']
  ],
  sources:[
    'A. I. Sabra (trans.), "The Optics of Ibn al-Haytham, Books I–III: On Direct Vision" (The Warburg Institute, University of London, 1989).',
    'Jim Al-Khalili, "Pathfinders: The Golden Age of Arabic Science" (Allen Lane, 2010), the chapter on Ibn al-Haytham.'
  ],
  accuracyNote:"Ibn al-Haytham did not invent the pinhole camera: Mozi in China and Aristotle had noted the effect. He is credited with the first systematic experimental account of it, and with showing that light enters the eye. 'Toledo' marks the region of the Latin translation (De aspectibus). The exact translator and place are uncertain, so treat that stop as 'needs verification' and swap it for 'Latin Europe' if you prefer."
};

const EP=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);const lp=(a,b,t)=>a+(b-a)*t;
  function phone(g,K){
    K.shadow(g,20,280,230,40,.5);
    const body=g.createLinearGradient(-170,-300,170,300);body.addColorStop(0,'#5b6168');body.addColorStop(.4,'#2c3036');body.addColorStop(1,'#15171a');
    g.fillStyle=body;K.rr(g,-160,-290,320,560,52);g.fill();g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=3;g.stroke();
    g.fillStyle='rgba(255,255,255,.06)';K.rr(g,-140,-270,280,520,40);g.fill();
    g.fillStyle='#202327';K.rr(g,-130,-260,170,170,38);g.fill();g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=2;g.stroke();
    [[-85,-215],[-5,-215],[-85,-135]].forEach(([x,y])=>{g.fillStyle='#0c0d0f';g.beginPath();g.arc(x,y,33,0,7);g.fill();g.fillStyle=K.radial(g,x,y,26,[[0,'#2a3a6a'],[.5,'#10162a'],[1,'#050608']],x-8,y-8);g.beginPath();g.arc(x,y,24,0,7);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(x-8,y-9,5,0,7);g.fill();g.strokeStyle='rgba(180,190,210,.4)';g.lineWidth=2;g.beginPath();g.arc(x,y,30,0,7);g.stroke();});
    g.fillStyle='#f3e6b0';g.beginPath();g.arc(-5,-135,10,0,7);g.fill();
    g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.moveTo(-160,-200);g.lineTo(-60,-290);g.lineTo(0,-290);g.lineTo(-160,-80);g.closePath();g.fill();
  }
  function box(g,K,t){
    K.shadow(g,0,265,300,44,.55);
    const w=420,h=300,d=110;
    const wood=(x0,x1)=>{const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,'#3e2614');gr.addColorStop(.4,'#7a5232');gr.addColorStop(1,'#4a2e18');return gr;};
    g.fillStyle='#5b3a20';g.beginPath();g.moveTo(-w/2,-h/2+40);g.lineTo(-w/2+d,-h/2-40+40-d*.45);g.lineTo(w/2+d,-h/2-d*.45);g.lineTo(w/2,-h/2+40);g.closePath();g.fill();
    g.fillStyle='#3a2312';g.beginPath();g.moveTo(w/2,-h/2+40);g.lineTo(w/2+d,-h/2-d*.45);g.lineTo(w/2+d,h/2-d*.45+40);g.lineTo(w/2,h/2+40);g.closePath();g.fill();
    g.fillStyle=wood(-w/2,w/2);g.fillRect(-w/2,-h/2+40,w,h);
    g.strokeStyle='rgba(30,15,5,.4)';g.lineWidth=2;for(let i=1;i<6;i++){g.beginPath();g.moveTo(-w/2,-h/2+40+i*h/6+Math.sin(i)*4);g.bezierCurveTo(-60,-h/2+40+i*h/6-6,60,-h/2+40+i*h/6+8,w/2,-h/2+40+i*h/6);g.stroke();}
    g.strokeStyle=K.brass(g,-w/2,0,w/2,0);g.lineWidth=5;g.strokeRect(-w/2+8,-h/2+48,w-16,h-16);
    const fl=.85+.15*Math.sin(t*5);K.glow(g,0,30,110*fl,1);g.fillStyle='#fff6d6';g.beginPath();g.arc(0,30,9,0,7);g.fill();
    g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(-300,-250,0,30);gr.addColorStop(0,'rgba(255,235,170,0)');gr.addColorStop(1,'rgba(255,235,170,.35)');g.fillStyle=gr;g.beginPath();g.moveTo(-330,-260);g.lineTo(-250,-300);g.lineTo(4,26);g.lineTo(-4,34);g.closePath();g.fill();g.restore();
  }
  function eye(g,K,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#efe6d2';g.beginPath();g.moveTo(-120,0);g.quadraticCurveTo(0,-90,120,0);g.quadraticCurveTo(0,90,-120,0);g.fill();g.fillStyle=K.radial(g,0,0,48,[[0,'#2a1a10'],[.35,'#5b3a1e'],[.75,'#8a6a3a'],[1,'#3a2614']]);g.beginPath();g.arc(0,0,46,0,7);g.fill();g.fillStyle='#0b0705';g.beginPath();g.arc(0,0,18,0,7);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(-14,-14,8,0,7);g.fill();g.strokeStyle='#2b1c10';g.lineWidth=5;g.beginPath();g.moveTo(-120,0);g.quadraticCurveTo(0,-90,120,0);g.quadraticCurveTo(0,90,-120,0);g.stroke();g.restore();}
  function palm(g,K,x,y,s,flip=1,a=1){g.save();g.globalAlpha*=a;g.translate(x,y);g.scale(s,s*flip);g.strokeStyle='#8a6a3a';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(12,-90,0,-180);g.stroke();for(let i=0;i<7;i++){const an=-Math.PI/2+(i-3)*.42;g.strokeStyle='#4f7d45';g.lineWidth=9;g.beginPath();g.moveTo(0,-180);g.quadraticCurveTo(Math.cos(an)*60,-180+Math.sin(an)*60-20,Math.cos(an)*100,-180+Math.sin(an)*90+30);g.stroke();}g.restore();}
  function lamp(g,K,x,y,t,a=1){g.save();g.globalAlpha*=a;g.fillStyle=K.brass(g,x-30,0,x+30,0);g.beginPath();g.ellipse(x,y+10,34,14,0,0,7);g.fill();g.beginPath();g.moveTo(x+30,y+6);g.lineTo(x+52,y-2);g.lineTo(x+30,y+14);g.fill();g.restore();K.flame(g,x+48,y-2,16,t,a);K.glow(g,x+48,y-14,60,a*.8);}
  return{
    drawModern(g,t,K){phone(g,K);},
    drawAncient(g,t,K){box(g,K,t);},
    drawProp(g,t,K){g.save();g.rotate(-.4);g.strokeStyle=K.brass(g,-40,0,40,0);g.lineWidth=7;g.beginPath();g.arc(0,0,38,0,7);g.stroke();g.fillStyle='rgba(200,230,255,.25)';g.beginPath();g.arc(0,0,35,0,7);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(-12,-14,10,5,-.6,0,7);g.fill();g.fillStyle=K.brass(g,-8,0,8,0);g.fillRect(-7,38,14,60);g.restore();},
    drawProblem(g,lt,K){
      eye(g,K,-170,0,1.25);
      g.save();g.lineCap='round';for(let i=-3;i<=3;i++){const an=i*.16;const p=((lt*.7+i*.13)%1+1)%1;g.strokeStyle='rgba(160,50,62,.9)';g.lineWidth=5;g.setLineDash([16,14]);g.lineDashOffset=-lt*60;g.beginPath();g.moveTo(-40,0);g.lineTo(-40+Math.cos(an)*440,Math.sin(an)*440);g.stroke();}g.restore();
      g.save();g.globalAlpha*=.7;g.fillStyle='#d9c9a3';K.star8(g,330,-180,22);g.fill();g.restore();
      K.label(g,'Old idea: rays leave the eye',0,270,.95,'center',24);
      const p=.5+.5*Math.sin(lt*2.4);K.text(g,'?',320,120,{font:`700 170px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*p});
    },
    drawInvention(g,step,sp,lt,K){
      const wallX=40,ex=wallX-13,hy=-20,ey=hy,back=380;
      const dark=step===0?eo(sp*1.6):1;
      g.fillStyle=`rgba(2,8,8,${.2+.65*dark})`;g.fillRect(wallX,-340,back-wallX+60,680);
      g.fillStyle=`rgba(232,199,102,${.04+.08*(1-dark)})`;g.fillRect(-460,-340,wallX-26+460,680);
      g.fillStyle=K.radial(g,back+14,hy,300,[[0,'#d9c9a3'],[1,'#8a7a5a']]);g.fillRect(back,-300,26,560);
      g.fillStyle='#3a2a1a';g.fillRect(wallX-26,-340,26,hy-6+340);g.fillRect(wallX-26,hy+6,26,340-hy);
      g.strokeStyle='rgba(232,199,102,.5)';g.lineWidth=2;g.strokeRect(wallX-26,-340,26,680);
      K.label(g,'Outside',-210,-290,.8,'center',22);K.label(g,'Dark room',210,-290,.8*dark,'center',22);
      K.glow(g,ex,hy,60,.9);
      const proj=(x,y)=>[back,ey+(ey-y)*(back-ex)/(ex-x)];
      if(step<3){
        const tx=-330,base=200,s=1.55,top=base-300*s*.62;
        palm(g,K,tx,base,s,1,1);
        if(step>=1){
          const pts=[[tx,top],[tx,base]];
          const p1=step===1?eo(sp*1.3):1;
          g.save();g.lineCap='round';g.strokeStyle=K.C.goldL;g.lineWidth=4;
          pts.forEach(([x,y])=>{g.beginPath();g.moveTo(x,y);g.lineTo(lp(x,ex,p1),lp(y,ey,p1));g.stroke();
            if(step>=2){const p2=step===2?eo(sp*1.5):1;const [fx,fy]=proj(x,y);g.beginPath();g.moveTo(ex,ey);g.lineTo(lp(ex,fx,p2),lp(ey,fy,p2));g.stroke();}});
          g.restore();
          pts.forEach(([x,y])=>{g.fillStyle=K.C.goldL;g.beginPath();g.arc(x,y,9,0,7);g.fill();});
        }
        if(step>=2){const ia=step===2?eo(sp*1.6-.5):1;const m=(back-ex)/(ex-tx);const [,iy]=proj(tx,base);
          g.save();g.globalAlpha*=ia;g.translate(back-14,iy);g.scale(.62,1);g.shadowColor='rgba(255,230,160,.9)';g.shadowBlur=14;palm(g,K,0,0,s*m,-1,1);g.restore();
          K.callout(g,back-20,iy+120,250,250,'Upside down',ia,'right');
        }
        K.callout(g,ex,hy,-60,-200,'Tiny hole',step===0?eo(sp*2):.9,'right');
        if(step===1)K.label(g,'Straight lines',-180,290,eo(sp*2),'center',24);
      }else{
        const ys=[-200,-20,160];
        const cover=eo((sp-.45)*3);
        ys.forEach((y,i)=>{lamp(g,K,-400,y,lt+i,1);
          const sx=-400+48,sy=y-14;const [,fy]=proj(sx,sy);
          const vis=i===1?1-cover:1;const a=vis*eo(sp*3);
          g.save();g.globalAlpha*=a;g.strokeStyle='rgba(232,199,102,.85)';g.lineWidth=3;g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);g.lineTo(back,fy);g.stroke();g.restore();
          K.glow(g,back+4,fy,70,a*1.2);g.save();g.globalAlpha*=a;g.fillStyle='#fff3c4';g.beginPath();g.arc(back+4,fy,10,0,7);g.fill();g.restore();
        });
        g.save();g.globalAlpha*=cover;g.fillStyle=K.C.burg;K.rr(g,-250,-95,40,130,8);g.fill();g.strokeStyle=K.C.goldL;g.lineWidth=2;g.stroke();g.restore();
        K.label(g,'3 lamps → 3 spots',-200,300,eo(sp*3)*(1-cover),'center',24);
        K.label(g,'Cover one: its spot vanishes',0,300,cover,'center',24);
      }
    }
  };
})();
