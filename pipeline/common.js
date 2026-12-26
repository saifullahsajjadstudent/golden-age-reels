const HX=(()=>{
  const cl=v=>Math.max(0,Math.min(1,v));const eo=t=>1-Math.pow(1-cl(t),3);const INK='#4a2c14';
  return{
    cl,eo,INK,
    page(g,K,x,y,w,h,seed,lines=8,rot=0){g.save();g.rotate(rot);K.parchment(g,x,y,w,h,seed);K.scribble(g,x+30,y+50,w-60,lines,34,seed,INK,.8);g.restore();},
    q(g,K,x,y,lt,size=160){const p=.5+.5*Math.sin(lt*2.4);K.text(g,'?',x,y,{font:`700 ${size}px ${K.F.pf}`,color:K.C.goldL,a:.35+.3*p});},
    phone(g,K,t,screen){K.shadow(g,20,285,230,40,.5);g.fillStyle='#16181b';K.rr(g,-160,-290,320,570,50);g.fill();g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=3;g.stroke();
      g.save();K.rr(g,-146,-276,292,542,40);g.clip();g.fillStyle='#0f1620';g.fillRect(-150,-280,300,560);screen&&screen(g);g.restore();},
    person(g,x,y,s,col='#D9C9A3'){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.beginPath();g.arc(0,-110,40,0,7);g.fill();g.beginPath();g.moveTo(-55,-50);g.quadraticCurveTo(0,-75,55,-50);g.lineTo(60,80);g.lineTo(-60,80);g.closePath();g.fill();g.restore();},
    gear(g,K,x,y,R,n,rot,fill,ink){g.save();g.translate(x,y);g.rotate(rot);g.beginPath();for(let i=0;i<n*2;i++){const a0=i/(n*2)*Math.PI*2,a1=(i+1)/(n*2)*Math.PI*2;const r=i%2?R:R+R*.16;g.arc(0,0,r,a0,a1);}g.closePath();
      if(ink){g.strokeStyle=ink;g.lineWidth=2.5;g.stroke();}else{g.fillStyle=fill||K.brass(g,-R,-R,R,R);g.fill();g.strokeStyle='rgba(60,38,8,.5)';g.lineWidth=2;g.stroke();}
      g.fillStyle=ink?'transparent':'rgba(40,25,8,.7)';if(!ink){g.beginPath();g.arc(0,0,R*.22,0,7);g.fill();}else{g.beginPath();g.arc(0,0,R*.22,0,7);g.stroke();}g.restore();},
    eye(g,K,x,y,s,cloud=0){g.save();g.translate(x,y);g.scale(s,s);
      g.fillStyle='#F1E6D2';g.beginPath();g.arc(0,0,200,0,7);g.fill();g.strokeStyle='#8a6a4a';g.lineWidth=4;g.stroke();
      g.fillStyle='rgba(190,225,240,.5)';g.beginPath();g.arc(-150,0,95,Math.PI*.6,Math.PI*1.4);g.closePath();g.fill();g.strokeStyle='rgba(120,170,200,.9)';g.lineWidth=4;g.beginPath();g.arc(-150,0,95,Math.PI*.62,Math.PI*1.38);g.stroke();
      g.fillStyle='#6a4a2a';g.fillRect(-140,-80,14,55);g.fillRect(-140,25,14,55);
      g.fillStyle=`rgba(${Math.round(180+60*cloud)},${Math.round(210+20*cloud)},${Math.round(235-20*cloud)},${.55+.4*cloud})`;g.beginPath();g.ellipse(-100,0,34,70,0,0,7);g.fill();g.strokeStyle='rgba(120,100,80,.6)';g.lineWidth=2;g.stroke();
      g.strokeStyle='rgba(107,29,42,.7)';g.lineWidth=10;g.beginPath();g.arc(0,0,186,-.5,.5);g.stroke();g.strokeStyle='#D9C9A3';g.lineWidth=14;g.beginPath();g.moveTo(190,-20);g.lineTo(300,-40);g.moveTo(190,20);g.lineTo(300,40);g.stroke();g.restore();},
    books(g,K,x,y,w,rows,p){const cols=['#6B1D2A','#2F5A4A','#7a5232','#3a4a6a','#8a6a2a'];for(let r=0;r<rows;r++){g.fillStyle='#5a3a20';g.fillRect(x,y+r*120,w,14);const n=Math.floor(w/34);for(let i=0;i<n;i++){const v=eo(p*2.5-(r*n+i)/(rows*n));if(v<=0)continue;const h=60+((i*13+r*7)%34);g.save();g.globalAlpha*=v;g.fillStyle=cols[(i+r)%5];g.fillRect(x+6+i*34,y+r*120-h,28,h);g.fillStyle='rgba(232,199,102,.55)';g.fillRect(x+6+i*34,y+r*120-h+10,28,3);g.restore();}}},
    stars(g,K,seed,n,w,h,t,a=1){const R=K.rng(seed);for(let i=0;i<n;i++){const x=(R()-.5)*w,y=(R()-.5)*h,s=.6+R()*2.2,tw=.6+.4*Math.sin(t*2+i);g.fillStyle=`rgba(255,250,230,${a*tw*(.4+R()*.6)})`;g.beginPath();g.arc(x,y,s,0,7);g.fill();}},
    dome(g,K,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=K.gold(g,-40,-60,40,0);g.beginPath();g.moveTo(-40,0);g.quadraticCurveTo(-40,-55,0,-60);g.quadraticCurveTo(40,-55,40,0);g.closePath();g.fill();g.fillRect(-46,0,92,30);g.fillRect(-3,-78,6,20);g.restore();},
    label(g,K,s,y,a){K.label(g,s,0,y,a,'center',22);}
  };
})();
