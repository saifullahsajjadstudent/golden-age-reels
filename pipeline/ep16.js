const CONFIG={insetLeft:1,episodeNumber:16,slug:'hospital',inventionName:'The Hospital',inventionTitle:'Care for everyone',inventorName:'Sultan Qalawun',inventorFullName:'al-Malik al-Mansur Sayf al-Din Qalawun',inventorArabic:'المنصور قلاوون',century:'13th Century',city:'Cairo',portrait:{turban:1.2,beard:1.1},
hookAncientCaption:'Cairo · 1284',problemTitle:'Care, if you could pay',
legacyCities:[{name:'Baghdad',lon:44.4,lat:33.3,note:'early hospitals, 9th c.',align:'left',dy:36},{name:'Damascus',lon:36.3,lat:33.5,note:'Nuri hospital, 1154',align:'right',dy:-14},{name:'Cairo',lon:31.2,lat:30.0,note:'al-Mansuri, 1284',align:'left',dy:36}],
todayLine:'Teaching hospitals follow the same model.',endCredit:'Qalawun · Cairo · 1284',nextTeaser:'The Cataract Needle',outroLine:'Which invention should be No. 031?',
shotList:[['Hook','Modern hospital bed morphs into a domed courtyard hospital.'],['Invention','Wards plan, specialists, pharmacy and teaching, endowment coins.']],
sources:['US National Library of Medicine, "Islamic Culture and the Medical Arts": hospitals and the Mansuri hospital (completed 1284).','Mona Youssef, "Bimaristan al-Mansouri", Hektoen International.'],
accuracyNote:'Hospitals existed before al-Mansuri (Baghdad, Damascus, earlier Cairo). The reel presents it as a large, free, endowed, teaching hospital, not the first hospital.'};
const EP=(()=>{const {eo,cl,INK}=HX;
function facade(g,K,s){g.save();g.scale(s,s);g.fillStyle=K.radial(g,0,0,500,[[0,'#F1E6CF'],[1,'#CDBB96']]);g.fillRect(-300,-120,600,330);HX.dome(g,K,0,-120,2.4);HX.dome(g,K,-200,-120,1.2);HX.dome(g,K,200,-120,1.2);
 [-180,0,180].forEach((x,i)=>{g.fillStyle='#3a2a1a';g.beginPath();g.moveTo(x-50,210);g.lineTo(x-50,40);g.arc(x,40,50,Math.PI,0);g.lineTo(x+50,210);g.fill();g.strokeStyle=K.C.gold;g.lineWidth=4;g.stroke();});g.restore();}
return{
drawModern(g,t,K){K.shadow(g,0,270,260,36,.5);g.strokeStyle=K.steel(g,-250,0,250,0);g.lineWidth=12;g.beginPath();g.moveTo(-230,240);g.lineTo(-230,60);g.moveTo(230,240);g.lineTo(230,60);g.moveTo(-230,120);g.lineTo(230,120);g.stroke();
 g.fillStyle='#e8eef2';K.rr(g,-240,40,480,80,20);g.fill();g.fillStyle='#ffffff';K.rr(g,-220,10,150,60,24);g.fill();g.fillStyle='#8fb7d8';K.rr(g,-60,30,280,40,14);g.fill();
 g.fillStyle='#1a1d20';K.rr(g,110,-250,170,130,14);g.fill();g.strokeStyle='#4FE3A0';g.lineWidth=4;g.beginPath();for(let x=0;x<=150;x+=3){const ph=((x+t*120)%75);const y=ph>40&&ph<48?-(ph-40)*5:0;x?g.lineTo(120+x,-190+y):g.moveTo(120,-190+y);}g.stroke();g.strokeStyle='#9aa4ad';g.lineWidth=6;g.beginPath();g.moveTo(195,-120);g.lineTo(195,40);g.stroke();
 g.fillStyle='#d23c50';g.fillRect(-230,-230,90,30);g.fillRect(-200,-260,30,90);},
drawAncient(g,t,K){K.shadow(g,0,270,300,40,.5);facade(g,K,.85);},
drawProp(g,t,K){HX.dome(g,K,0,20,.7);},
drawProblem(g,lt,K){g.fillStyle='#CDBB96';g.beginPath();g.moveTo(-260,220);g.lineTo(-260,-20);g.lineTo(-60,-180);g.lineTo(140,-20);g.lineTo(140,220);g.closePath();g.fill();g.fillStyle='#3a2a1a';g.fillRect(-170,60,90,160);
 g.fillStyle='#7a5232';g.fillRect(-30,140,150,30);HX.person(g,40,120,.5,'#8a6a4a');HX.q(g,K,330,60,lt);K.label(g,'Nursed at home · doctors cost money',0,300,.95,'center',22);},
drawInvention(g,step,sp,lt,K){
 if(step===0){const W=[['MEN',-330,-250],['WOMEN',30,-250],['FEVERS',-330,30],['SURGERY',30,30]];W.forEach(([n,x,y],i)=>{const a=eo(sp*3-i*.3);g.save();g.globalAlpha*=a;g.fillStyle='rgba(245,239,224,.08)';K.rr(g,x,y,300,240,16);g.fill();g.strokeStyle=K.C.goldL;g.lineWidth=3;g.stroke();for(let b=0;b<4;b++){g.fillStyle='#D9C9A3';K.rr(g,x+30+b*66,y+120,44,80,8);g.fill();}g.restore();K.label(g,n,x+150,y+60,a,'center',26);});}
 else if(step===1){[['Internal medicine','♥'],['Eye care','◉'],['Surgery','✚']].forEach(([n,ic],i)=>{const a=eo(sp*3-i*.4);const x=-280+i*280;g.save();g.globalAlpha*=a;K.parchment(g,x-110,-180,220,280,i+5);g.restore();K.text(g,ic,x,-40,{font:`700 110px ${K.F.in}`,color:K.C.burg,a});K.label(g,n,x,180,a,'center',22);});}
 else if(step===2){HX.books(g,K,-400,-120,380,2,sp);for(let i=0;i<5;i++){g.fillStyle=['#5a8a5a','#8a5a9a','#a0502a','#4a6a9a','#9a8a3a'][i];K.rr(g,-390+i*72,90,56,80,12);g.fill();}g.fillStyle='#7a5232';g.fillRect(80,0,300,24);HX.person(g,230,-40,.7,K.C.goldL);for(let i=0;i<5;i++){HX.person(g,90+i*70,190,.4);}K.label(g,'Pharmacy',-210,250,eo(sp*3),'center',24);K.label(g,'Teaching',230,250,eo(sp*3-.5),'center',24);}
 else{for(let i=0;i<4;i++){g.fillStyle='#CDBB96';g.fillRect(-420+i*100,40,86,140);g.fillStyle='#6B1D2A';g.fillRect(-410+i*100,60,66,50);}g.save();g.translate(260,40);facade(g,K,.4);g.restore();
  for(let i=0;i<8;i++){const ph=((lt*.6+i/8)%1);const x=-260+ph*480,y=20-Math.sin(ph*Math.PI)*160;g.fillStyle=K.gold(g,x-14,y-14,x+14,y+14);g.beginPath();g.arc(x,y,14,0,7);g.fill();}
  K.label(g,'Shop rents',-270,240,1,'center',24);K.label(g,'Patients pay nothing',260,240,eo(sp*3-.6),'center',24);}
}};})();
