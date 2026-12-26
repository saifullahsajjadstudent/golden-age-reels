const CONFIG={insetLeft:1,episodeNumber:18,slug:'elephant-clock',inventionName:'The Elephant Clock',inventionTitle:'Time from a sinking bowl',inventorName:'Al-Jazari',inventorFullName:"Badi' al-Zaman Abu al-'Izz Isma'il ibn al-Razzaz al-Jazari",inventorArabic:'بديع الزمان الجزري',century:'Early 13th Century',city:'Diyarbakır',portrait:{turban:1.1,beard:1.1},
hookAncientCaption:'Diyarbakır · 1206',problemTitle:'Hard to read',
legacyCities:[{name:'Diyarbakır',lon:40.2,lat:37.9,note:'Book of Knowledge, 1206',align:'right',dy:-14},{name:'Frankfurt',lon:8.7,lat:50.1,note:'museum replica',align:'left',dy:-14},{name:'Dubai',lon:55.3,lat:25.2,note:'full-size replica',align:'right',dy:36}],
todayLine:'Working replicas still run today.',endCredit:'Al-Jazari · Diyarbakır · 1206',nextTeaser:'Trigonometry',outroLine:'Which invention should be No. 031?',
shotList:[['Hook','Wristwatch morphs into the elephant clock.'],['Invention','Cutaway: floating bowl sinks, strings release a ball, serpent tips, bowl resets.']],
sources:['Donald R. Hill (trans.), al-Jazari, "The Book of Knowledge of Ingenious Mechanical Devices" (1974): the elephant clock.','Metropolitan Museum of Art, folio "The Elephant Clock" from al-Jazari\'s Book of Knowledge (57.51.23).'],
accuracyNote:'The half-hour sinking-bowl timer follows the Indian ghatika tradition. A popular quote in which al-Jazari assigns each part of the clock to a culture is poorly sourced, so the reel leaves it out.'};
const EP=(()=>{const {eo,cl,INK}=HX;
function elephant(g,K,t,cut,phase,ink){const col=ink?null:K.radial(g,-60,0,300,[[0,'#9aa4ad'],[1,'#4a5158']]);
 g.save();if(ink){g.strokeStyle=INK;g.lineWidth=3;}
 const body=()=>{g.beginPath();g.ellipse(0,60,230,140,0,0,7);};body();ink?g.stroke():(g.fillStyle=col,g.fill());
 [[-160],[-70],[70],[160]].forEach(([x])=>{g.beginPath();K.rr(g,x-30,140,60,130,20);ink?g.stroke():(g.fillStyle=col,g.fill());});
 g.beginPath();g.ellipse(-230,0,90,80,0,0,7);ink?g.stroke():(g.fillStyle=col,g.fill());g.beginPath();g.moveTo(-290,40);g.quadraticCurveTo(-330,150,-280,230);g.lineWidth=ink?3:34;g.strokeStyle=ink?INK:'#7d878f';g.stroke();
 g.beginPath();g.ellipse(-190,10,50,70,.2,0,7);ink?(g.lineWidth=3,g.strokeStyle=INK,g.stroke()):(g.fillStyle='#6a737b',g.fill());
 // tower
 g.beginPath();g.rect(-80,-200,160,130);ink?(g.lineWidth=3,g.stroke()):(g.fillStyle=K.radial(g,0,-140,160,[[0,'#d9a04a'],[1,'#8a5a1a']]),g.fill());
 g.beginPath();g.moveTo(-90,-200);g.quadraticCurveTo(-90,-290,0,-300);g.quadraticCurveTo(90,-290,90,-200);g.closePath();ink?g.stroke():(g.fillStyle=K.gold(g,-90,-300,90,-200),g.fill());
 if(!ink){g.fillStyle=K.C.burg;g.beginPath();g.moveTo(0,-300);g.lineTo(-20,-340);g.lineTo(20,-340);g.closePath();g.fill();}
 if(cut){g.fillStyle='rgba(6,26,26,.85)';g.beginPath();g.ellipse(20,60,150,90,0,0,7);g.fill();g.fillStyle='rgba(120,190,220,.6)';g.fillRect(-120,70,280,70);
  const sink=phase;g.fillStyle=K.brass(g,-60,0,60,0);g.beginPath();g.ellipse(20,70+sink*40,60,18,0,0,Math.PI);g.fill();g.fillRect(-40,54+sink*40,120,16);
  g.strokeStyle=K.C.goldL;g.lineWidth=3;g.beginPath();g.moveTo(20,60+sink*40);g.lineTo(20,-80);g.lineTo(40,-150);g.stroke();}
 g.restore();}
return{
drawModern(g,t,K){K.shadow(g,0,270,170,30,.5);g.fillStyle='#2a2a2e';K.rr(g,-70,-290,140,580,40);g.fill();g.fillStyle=K.steel(g,-180,0,180,0);g.beginPath();g.arc(0,0,170,0,7);g.fill();g.fillStyle='#f7f7f2';g.beginPath();g.arc(0,0,148,0,7);g.fill();
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.strokeStyle='#222';g.lineWidth=i%3?3:6;g.beginPath();g.moveTo(Math.cos(a)*122,Math.sin(a)*122);g.lineTo(Math.cos(a)*138,Math.sin(a)*138);g.stroke();}
 const s=t%60/60*Math.PI*2;g.strokeStyle='#222';g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(-1.2)*70,Math.sin(-1.2)*70);g.moveTo(0,0);g.lineTo(Math.cos(-.3)*105,Math.sin(-.3)*105);g.stroke();g.strokeStyle='#d23c50';g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(s-Math.PI/2)*120,Math.sin(s-Math.PI/2)*120);g.stroke();},
drawAncient(g,t,K){K.shadow(g,0,280,280,40,.5);g.save();g.scale(.95,.95);g.translate(30,0);elephant(g,K,t,false,0);g.restore();},
drawProp(g,t,K){g.save();g.scale(.16,.16);elephant(g,K,t,false,0);g.restore();},
drawProblem(g,lt,K){g.fillStyle='rgba(200,230,240,.18)';K.rr(g,-140,-240,280,440,30);g.fill();g.strokeStyle='rgba(225,245,250,.8)';g.lineWidth=4;g.stroke();const lv=.3+.2*Math.sin(lt*.5);g.fillStyle='rgba(120,190,220,.6)';g.fillRect(-134,-234+(1-lv)*428,268,lv*428);
 for(let i=0;i<10;i++){g.strokeStyle=K.C.goldL;g.lineWidth=2;g.beginPath();g.moveTo(-140,-200+i*40);g.lineTo(-110,-200+i*40);g.stroke();}HX.q(g,K,330,40,lt);K.label(g,'Read the water level, up close',0,300,.95,'center',22);},
drawInvention(g,step,sp,lt,K){
 const ph=step===0?.1:step===1?eo(sp):step===2?1:1-eo(sp*1.5);
 g.save();g.translate(40,20);g.scale(.95,.95);elephant(g,K,lt,true,ph);
 if(step>=2){const bp=step===2?eo(sp*1.4):1;const bx=-60+bp*80,by=-170+bp*(step===2?0:0);g.fillStyle=K.gold(g,bx-14,by-14,bx+14,by+14);g.beginPath();g.arc(step===3?60+eo(sp*2)*80:bx,step===3?-160+eo(sp*2)*120:by,14,0,7);g.fill();}
 if(step===3){g.save();g.translate(140,-60);g.rotate(-eo(sp*2)*.6);g.strokeStyle='#4f7d45';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(60,40,100,-20);g.stroke();g.restore();}
 g.restore();
 const L=[[60,90,420,-340,'Bowl with a small hole','right'],[60,130,420,-340,'Sinks in 30 minutes','right'],[0,-140,-400,-340,'Strings release a ball','left'],[200,-60,420,-340,'Serpent tips, bowl resets','right']][step];K.callout(g,L[0],L[1],L[2],L[3],L[4],eo(sp*3),L[5]);}
};})();
