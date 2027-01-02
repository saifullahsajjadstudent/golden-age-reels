/* Richer scene kit for episodes 31+ (landscapes, terrain, people, instruments) */
const SX={
  sky(g,K,x,y,w,h,top,bot){const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(x,y,w,h);},
  dunes(g,K,y,seed,cols,w=960,h=420){cols.forEach((c,i)=>{const R=K.rng(seed+i);const a=R()*6,b=R()*6;const yy=y+i*46;g.fillStyle=c;g.beginPath();g.moveTo(-w/2,y+h);for(let x=-w/2;x<=w/2;x+=12)g.lineTo(x,yy+Math.sin(x*.006+a)*16+Math.sin(x*.017+b)*6);g.lineTo(w/2,y+h);g.closePath();g.fill();});},
  walker(g,x,y,s,lt,col='#F5EFE0',dir=1,staff=true){g.save();g.translate(x,y);g.scale(s*dir,s);const st=Math.sin(lt*6);g.lineCap='round';g.strokeStyle='#3a2a1a';g.lineWidth=7;g.beginPath();g.moveTo(-3,-30);g.lineTo(-3+st*13,0);g.moveTo(3,-30);g.lineTo(3-st*13,0);g.stroke();
    g.fillStyle=col;g.beginPath();g.moveTo(-13,-82);g.quadraticCurveTo(0,-90,13,-82);g.lineTo(19,-20);g.lineTo(-19,-20);g.closePath();g.fill();g.fillStyle='rgba(0,0,0,.16)';g.fillRect(-19,-20,38,-6);g.fillStyle='#6B1D2A';g.fillRect(-16,-54,33,6);
    g.fillStyle='#8a5a38';g.beginPath();g.arc(2,-99,11,0,7);g.fill();g.fillStyle='#3a2418';g.beginPath();g.arc(5,-93,8,0,Math.PI);g.fill();g.fillStyle='#F5EFE0';g.beginPath();g.ellipse(0,-108,15,9,-.1,0,7);g.fill();
    g.strokeStyle=col;g.lineWidth=8;g.beginPath();g.moveTo(6,-76);g.lineTo(24,-56+st*4);g.stroke();if(staff){g.strokeStyle='#7a5232';g.lineWidth=4;g.beginPath();g.moveTo(26,-96+st*3);g.lineTo(28,0);g.stroke();}g.restore();},
  quadrant(g,K,x,y,R,alt,lt){/* wooden quadrant on a stand; alt in radians: sight line elevation */
    g.save();g.translate(x,y);g.strokeStyle='#5a3a20';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(-46,R*.95);g.moveTo(0,0);g.lineTo(46,R*.95);g.stroke();
    g.save();g.rotate(-alt);g.fillStyle=K.brass(g,-R,-R,R*.2,R);g.beginPath();g.moveTo(0,0);g.lineTo(R,0);g.arc(0,0,R,0,Math.PI/2);g.closePath();g.fill();g.fillStyle='rgba(20,12,4,.55)';g.beginPath();g.moveTo(14,14);g.lineTo(R*.72,14);g.arc(0,0,R*.72,.08,Math.PI/2-.08);g.closePath();g.fill();
    g.strokeStyle='#3a260a';for(let i=0;i<=30;i++){const a=i/30*Math.PI/2;g.lineWidth=i%5?1.5:3;g.beginPath();g.moveTo(Math.cos(a)*R*(i%5?.9:.82),Math.sin(a)*R*(i%5?.9:.82));g.lineTo(Math.cos(a)*R*.99,Math.sin(a)*R*.99);g.stroke();}
    g.fillStyle='#F7DE8E';g.fillRect(R*.2,-12,10,14);g.fillRect(R*.85,-12,10,14);g.restore();
    const sw=Math.sin((lt||0)*3)*.015;g.save();g.rotate(sw);g.strokeStyle='#F5EFE0';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(0,R*1.02);g.stroke();g.fillStyle=K.steel(g,-8,0,8,0);g.beginPath();g.moveTo(-9,R);g.lineTo(9,R);g.lineTo(0,R+24);g.closePath();g.fill();g.restore();
    g.fillStyle='#F7DE8E';g.beginPath();g.arc(0,0,8,0,7);g.fill();g.restore();},
  globe(g,K,x,y,R,rot){g.save();g.translate(x,y);K.glow(g,0,0,R*1.5,.5,'120,180,220');g.beginPath();g.arc(0,0,R,0,7);g.save();g.clip();g.fillStyle=K.radial(g,0,0,R,[[0,'#3f86b0'],[.7,'#1d5276'],[1,'#0a2438']],-R*.4,-R*.4);g.fillRect(-R,-R,2*R,2*R);
    /* real coastlines (Natural Earth 110m), orthographic, tilted 20 degrees north */
    const tl=.35,ct=Math.cos(tl),st=Math.sin(tl);g.fillStyle='#8a9c5c';g.strokeStyle='rgba(50,60,30,.6)';g.lineWidth=1.4;
    LAND110.forEach(r=>{let any=false;const P=r.map(([lo,la])=>{const l=lo*Math.PI/180+rot,f=la*Math.PI/180,cx=Math.cos(f)*Math.sin(l),cy=Math.sin(f),cz=Math.cos(f)*Math.cos(l);const y=cy*ct-cz*st,z=cy*st+cz*ct;if(z>0)any=true;return[cx,y,z];});if(!any)return;
      g.beginPath();P.forEach((c,i)=>{let px=c[0],py=c[1];if(c[2]<0){const k=1/Math.max(1e-6,Math.hypot(px,py));px*=k*1.01;py*=k*1.01;}i?g.lineTo(px*R,-py*R):g.moveTo(px*R,-py*R);});g.closePath();g.fill();g.stroke();});
    g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=1.5;for(let i=-2;i<=2;i++){g.beginPath();g.ellipse(0,-Math.sin(i*.5)*R,Math.cos(i*.5)*R,Math.cos(i*.5)*R*.12,0,0,7);g.stroke();}
    g.fillStyle=K.radial(g,0,0,R*1.25,[[0,'rgba(0,0,0,0)'],[.7,'rgba(0,0,0,.05)'],[1,'rgba(0,0,0,.75)']],-R*.45,-R*.45);g.fillRect(-R,-R,2*R,2*R);g.restore();g.strokeStyle='rgba(170,215,240,.5)';g.lineWidth=3;g.stroke();g.restore();},
  num(g,K,s,x,y,size,a=1,col){K.text(g,s,x,y,{font:`700 ${size}px ${K.F.cz}`,color:col||K.C.goldL,halo:'rgba(4,20,20,.85)',haloW:12,a});},
  tag(g,K,s,x,y,a=1,size=22){if(a<=0)return;g.save();g.globalAlpha*=a;g.font=`600 ${size}px ${K.F.in}`;if('letterSpacing' in g)g.letterSpacing='3px';const w=g.measureText(s.toUpperCase()).width+44;g.fillStyle='rgba(4,20,20,.82)';K.rr(g,x-w/2,y-size-8,w,size+30,(size+30)/2);g.fill();g.strokeStyle=K.C.gold;g.lineWidth=1.8;g.stroke();g.restore();K.label(g,s,x+1,y+1,a,'center',size);}
};
