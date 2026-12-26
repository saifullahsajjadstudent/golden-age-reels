const CONFIG={insetLeft:1,episodeNumber:19,slug:'trigonometry',inventionName:'Trigonometry',inventionTitle:'From chords to sines',inventorName:'Al-Battani',inventorFullName:'Abu Abdallah Muhammad ibn Jabir ibn Sinan al-Battani',inventorArabic:'محمد بن جابر البتاني',century:'c. 900',city:'Raqqa',portrait:{turban:1,beard:1.2},
hookAncientCaption:'Raqqa · c. 900',problemTitle:'Chords of circles',
legacyCities:[{name:'Raqqa',lon:39.0,lat:35.95,note:'observations, 877–918',align:'right',dy:36},{name:'Barcelona',lon:2.2,lat:41.4,note:'Latin translation, 12th c.',align:'left',dy:36},{name:'Frombork',lon:19.7,lat:54.4,note:'Copernicus, 1543',align:'left',dy:40},{name:'Prague',lon:14.4,lat:50.1,note:'Tycho and Kepler',align:'right',dy:30}],
todayLine:'Sines run every game engine and GPS fix.',endCredit:'Al-Battani · Raqqa · c. 900',nextTeaser:'The Observatory',outroLine:'Which invention should be No. 031?',
shotList:[['Hook','A sine wave on a screen morphs into a manuscript table of numbers.'],['Invention','Chord vs sine, half-chord triangle, sine table, year length.']],
sources:['Benno van Dalen, "Battānī", Biographical Encyclopedia of Astronomers (Springer, 2007).','J. J. O\'Connor and E. F. Robertson, "Al-Battani", MacTutor History of Mathematics, University of St Andrews.'],
accuracyNote:'The sine came from Indian astronomy, and the reel says so. Al-Battani is credited with using sines and trigonometric methods systematically in place of Ptolemy\'s geometric chords. His year length was 365 days, 5 hours, 46 minutes and 24 seconds, about two and a half minutes short.'};
const EP=(()=>{const {eo,cl,INK}=HX;
return{
drawModern(g,t,K){HX.phone(g,K,t,(g)=>{g.strokeStyle='rgba(97,175,239,.25)';g.lineWidth=1;for(let i=0;i<10;i++){g.beginPath();g.moveTo(-150,-260+i*56);g.lineTo(150,-260+i*56);g.stroke();}g.strokeStyle='#61afef';g.lineWidth=6;g.beginPath();for(let x=-140;x<=140;x+=4){const y=Math.sin(x/40+t*2)*90;x>-140?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();g.strokeStyle='#e5c07b';g.beginPath();for(let x=-140;x<=140;x+=4){const y=Math.cos(x/40+t*2)*90;x>-140?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();K.text(g,'sin  cos',0,220,{font:`600 34px ${K.F.in}`,color:'#d9efe9'});});},
drawAncient(g,t,K){g.save();g.rotate(.02);K.parchment(g,-260,-270,520,540,14);g.restore();const R=K.rng(3);for(let r=0;r<10;r++){for(let c=0;c<4;c++){K.text(g,String(Math.floor(R()*60)).padStart(2,'0'),-170+c*110,-170+r*42,{font:`600 30px ${K.F.cz}`,color:INK});}}g.strokeStyle='#8a2a20';g.lineWidth=2;g.strokeRect(-220,-210,440,430);},
drawProp(g,t,K){g.strokeStyle=K.C.goldL;g.lineWidth=5;g.beginPath();g.moveTo(-40,30);g.lineTo(40,30);g.lineTo(40,-40);g.closePath();g.stroke();},
drawProblem(g,lt,K){const R=230;g.strokeStyle=K.C.sand;g.lineWidth=4;g.beginPath();g.arc(0,0,R,0,7);g.stroke();const a=.9+Math.sin(lt)*.1;g.strokeStyle=K.C.burg;g.lineWidth=8;g.beginPath();g.moveTo(R*Math.cos(-a),R*Math.sin(-a));g.lineTo(R*Math.cos(a),R*Math.sin(a));g.stroke();g.strokeStyle=K.C.goldL;g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(R*Math.cos(-a),R*Math.sin(-a));g.moveTo(0,0);g.lineTo(R*Math.cos(a),R*Math.sin(a));g.stroke();K.label(g,'Chord',R*Math.cos(a)+80,0,1,'center',26);HX.q(g,K,-330,40,lt);K.label(g,"Ptolemy's chords: clumsy to calculate",0,300,.95,'center',22);},
drawInvention(g,step,sp,lt,K){const R=250,cx=-80,cy=40;const a=step===3?0:.75;
 if(step<3){g.strokeStyle=K.C.sand;g.lineWidth=3;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();g.beginPath();g.moveTo(cx-R-20,cy);g.lineTo(cx+R+20,cy);g.stroke();
  const px=cx+R*Math.cos(-a),py=cy+R*Math.sin(-a);
  if(step===0){g.strokeStyle=K.C.burg;g.lineWidth=7;g.beginPath();g.moveTo(px,py);g.lineTo(px,cy+R*Math.sin(a));g.globalAlpha*=1-eo(sp*2-.5);g.stroke();g.globalAlpha=1;}
  g.strokeStyle=K.C.goldL;g.lineWidth=3;g.beginPath();g.moveTo(cx,cy);g.lineTo(px,py);g.stroke();
  const sv=step===0?eo(sp*2-.6):1;g.strokeStyle='#E8C766';g.lineWidth=10;g.beginPath();g.moveTo(px,cy);g.lineTo(px,cy-(cy-py)*sv);g.stroke();
  g.strokeStyle=K.C.goldL;g.lineWidth=3;g.beginPath();g.arc(cx,cy,60,-a,0);g.stroke();K.text(g,'θ',cx+80,cy-14,{font:`italic 700 36px ${K.F.pf}`,color:K.C.goldL});
  K.label(g,'sine',px+60,(py+cy)/2,sv,'left',28);
  if(step===0){K.label(g,'Greek chord → Indian sine',0,-330,eo(sp*3),'center',24);}
  if(step===1){K.label(g,'Half the chord = sin θ',0,-330,eo(sp*3),'center',26);}
  if(step===2){const rows=[['10°','0.174'],['20°','0.342'],['30°','0.500'],['40°','0.643'],['50°','0.766']];rows.forEach((r,i)=>{const v=eo(sp*3-i*.3);K.text(g,r[0],320,-200+i*70,{font:`700 32px ${K.F.cz}`,color:K.C.goldL,a:v,align:'right'});K.text(g,r[1],340,-200+i*70,{font:`600 32px ${K.F.in}`,a:v,align:'left'});});K.label(g,'Tables, not constructions',0,330,eo(sp*3-1.4),'center',22);}}
 else{g.fillStyle=K.radial(g,-260,-40,90,[[0,'#FFF3C4'],[.5,'#E8C766'],[1,'rgba(232,199,102,0)']]);g.beginPath();g.arc(-260,-40,90,0,7);g.fill();g.strokeStyle='rgba(217,201,163,.4)';g.lineWidth=2;g.beginPath();g.ellipse(-260,-40,300,110,0,0,7);g.stroke();
  const ang=lt*.5;const ex=-260+Math.cos(ang)*300,ey=-40+Math.sin(ang)*110;g.fillStyle='#3a7ab0';g.beginPath();g.arc(ex,ey,30,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(ex-Math.sin(.41)*50,ey-Math.cos(.41)*50);g.lineTo(ex+Math.sin(.41)*50,ey+Math.cos(.41)*50);g.stroke();
  K.text(g,'365 d 5 h 46 m',0,-250,{font:`700 52px ${K.F.cz}`,color:K.C.goldL,a:eo(sp*2)});K.label(g,'His year length',0,-190,eo(sp*2),'center',22);K.label(g,'About 2½ minutes from today\'s value',0,300,eo(sp*3-1),'center',22);}
}};})();
