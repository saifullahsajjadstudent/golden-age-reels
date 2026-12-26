const CONFIG={insetLeft:1,episodeNumber:22,slug:'refraction',inventionName:'The Law of Refraction',inventionTitle:'How light bends',inventorName:'Ibn Sahl',inventorFullName:"Abu Sa'd al-'Ala' ibn Sahl",inventorArabic:'ابن سهل',century:'10th Century',city:'Baghdad',portrait:{turban:1,beard:.9},
hookAncientCaption:'Baghdad · c. 984',problemTitle:'Measured, not explained',
legacyCities:[{name:'Baghdad',lon:44.4,lat:33.3,note:'Burning Mirrors and Lenses, 984',align:'right',dy:-40},{name:'Cairo',lon:31.2,lat:30.0,note:'Ibn al-Haytham reads him',align:'left',dy:36},{name:'Leiden',lon:4.5,lat:52.2,note:'Snell, 1621',align:'left',dy:-14},{name:'Paris',lon:2.35,lat:48.85,note:'Rashed publishes, 1990',align:'left',dy:40}],
todayLine:'Glasses, cameras and fibre optics.',endCredit:'Ibn Sahl · Baghdad · c. 984',nextTeaser:'Gear Trains',outroLine:'Which invention should be No. 031?',
shotList:[['Hook','Modern glasses morph into an ink ray diagram.'],['Invention','Ray bending at a surface, constant ratio, sine form, perfect-focus lens.']],
sources:['Roshdi Rashed, "A Pioneer in Anaclastics: Ibn Sahl on Burning Mirrors and Lenses", Isis 81(3), 1990.','Sara Cerantola, "The Physics Law of Ibn Sahl: study and partial translation of his Kitāb al-Ḥarrāqāt", Anaquel de Estudios Árabes (2004).'],
accuracyNote:"Ibn Sahl expressed the law geometrically, as a fixed ratio of line lengths for a given material. The modern sine form came later. Credit for discovering the law rests on Rashed's 1990 identification of the manuscript."};
const EP=(()=>{const {eo,cl,INK}=HX;
return{
drawModern(g,t,K){K.shadow(g,0,200,260,30,.5);g.strokeStyle='#1a1a1a';g.lineWidth=16;g.beginPath();g.ellipse(-130,0,110,80,0,0,7);g.stroke();g.beginPath();g.ellipse(130,0,110,80,0,0,7);g.stroke();g.beginPath();g.moveTo(-20,-10);g.quadraticCurveTo(0,-30,20,-10);g.stroke();g.beginPath();g.moveTo(-240,-20);g.lineTo(-300,-40);g.moveTo(240,-20);g.lineTo(300,-40);g.stroke();
 [-130,130].forEach(x=>{g.fillStyle='rgba(180,220,240,.25)';g.beginPath();g.ellipse(x,0,102,72,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(x-40,-30,30,10,-.5,0,7);g.fill();});},
drawAncient(g,t,K){g.save();g.rotate(.02);K.parchment(g,-260,-260,520,520,23);g.restore();g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(-200,40);g.lineTo(200,40);g.stroke();g.beginPath();g.moveTo(-160,-160);g.lineTo(0,40);g.lineTo(80,200);g.stroke();g.setLineDash([6,6]);g.beginPath();g.moveTo(0,-160);g.lineTo(0,220);g.stroke();g.setLineDash([]);K.scribble(g,-220,-230,440,2,30,9,INK,.8);},
drawProp(g,t,K){g.fillStyle='rgba(200,230,240,.5)';g.beginPath();g.ellipse(0,0,20,44,0,0,7);g.fill();g.strokeStyle='rgba(230,250,255,.9)';g.lineWidth=3;g.stroke();},
drawProblem(g,lt,K){g.fillStyle='rgba(200,232,240,.15)';K.rr(g,-160,-160,320,400,20);g.fill();g.strokeStyle='rgba(225,245,250,.7)';g.lineWidth=4;g.stroke();g.fillStyle='rgba(120,190,220,.45)';g.fillRect(-154,20,308,214);g.strokeStyle='#D98A3A';g.lineWidth=16;g.lineCap='round';g.beginPath();g.moveTo(-60,-220);g.lineTo(10,20);g.lineTo(40,200);g.stroke();HX.q(g,K,330,0,lt);K.label(g,'Ptolemy measured it, but found no exact rule',0,300,.95,'center',22);},
drawInvention(g,step,sp,lt,K){
 if(step<3){g.fillStyle='rgba(120,190,220,.25)';g.fillRect(-460,20,920,380);g.strokeStyle='rgba(225,245,250,.7)';g.lineWidth=3;g.beginPath();g.moveTo(-460,20);g.lineTo(460,20);g.stroke();g.setLineDash([8,8]);g.beginPath();g.moveTo(0,-340);g.lineTo(0,360);g.stroke();g.setLineDash([]);
  K.label(g,'Air',-380,-20,1,'left',24);K.label(g,'Glass',-380,70,1,'left',24);
  const a1=.75,a2=Math.asin(Math.sin(a1)/1.5);const L1=320,L2=320;const sx=-Math.sin(a1)*L1,sy=20-Math.cos(a1)*L1;const ex=Math.sin(a2)*L2,ey=20+Math.cos(a2)*L2;const p=step===0?eo(sp*1.6):1;
  g.strokeStyle='#FFF3C4';g.lineWidth=7;g.beginPath();g.moveTo(sx,sy);if(p<.5){g.lineTo(sx+(0-sx)*p*2,sy+(20-sy)*p*2);}else{g.lineTo(0,20);g.lineTo(ex*(p-.5)*2,20+(ey-20)*(p-.5)*2);}g.stroke();
  if(step>=1){const q=step===1?eo(sp*2):1;g.strokeStyle=K.C.burg;g.lineWidth=6;g.globalAlpha*=q;g.beginPath();g.moveTo(sx,sy);g.lineTo(0,sy);g.stroke();g.strokeStyle=K.C.goldL;g.beginPath();g.moveTo(ex,ey);g.lineTo(0,ey);g.stroke();g.globalAlpha=1;
   if(step===1)K.text(g,'Fixed ratio for each material',0,-320,{font:`600 32px ${K.F.in}`,color:K.C.goldL,a:q});}
  if(step===2){K.text(g,'n₁ sin θ₁ = n₂ sin θ₂',0,-300,{font:`italic 700 54px ${K.F.pf}`,color:K.C.goldL,a:eo(sp*2),halo:'rgba(4,20,20,.8)',haloW:10});K.label(g,"Today: Snell's law",0,330,eo(sp*2-.5),'center',24);}
  if(step===0)K.label(g,'Light bends at the surface',0,-320,eo(sp*3),'center',26);}
 else{g.fillStyle='rgba(200,232,240,.25)';g.beginPath();g.moveTo(-60,-260);g.quadraticCurveTo(40,0,-60,260);g.lineTo(-120,260);g.lineTo(-120,-260);g.closePath();g.fill();g.strokeStyle='rgba(225,245,250,.8)';g.lineWidth=3;g.stroke();
  for(let i=-4;i<=4;i++){const y=i*55;const p=eo(sp*1.6);g.strokeStyle='#FFF3C4';g.lineWidth=3;g.beginPath();g.moveTo(-440,y);g.lineTo(-90,y);g.lineTo(-90+(330)*p,y+(0-y)*p);g.stroke();}
  K.glow(g,240,0,80,eo(sp*2-.6));K.label(g,'Every ray meets at one point',0,320,eo(sp*3-.8),'center',24);}
}};})();
