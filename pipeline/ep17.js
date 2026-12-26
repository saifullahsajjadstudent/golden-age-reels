const CONFIG={insetLeft:1,episodeNumber:17,slug:'cataract-needle',inventionName:'The Cataract Needle',inventionTitle:'Suction through a hollow needle',inventorName:'Ammar al-Mawsili',inventorFullName:"Abu al-Qasim 'Ammar ibn 'Ali al-Mawsili",inventorArabic:'عمار بن علي الموصلي',century:'c. 1000',city:'Cairo',portrait:{turban:1,beard:1},
hookAncientCaption:'Cairo · c. 1000',problemTitle:'The lens stayed in',
legacyCities:[{name:'Mosul',lon:43.1,lat:36.3,note:'his home city',align:'left',dy:-14},{name:'Cairo',lon:31.2,lat:30.0,note:'Book of Choice in Ophthalmology',align:'left',dy:36},{name:'Paris',lon:2.35,lat:48.85,note:'Laugier revives suction, 1847',align:'left',dy:36}],
todayLine:'Modern cataract surgery uses suction too.',endCredit:'Ammar al-Mawsili · Cairo · c. 1000',nextTeaser:'The Elephant Clock',outroLine:'Which invention should be No. 031?',
shotList:[['Hook','Modern eye chart morphs into an ink eye diagram.'],['Invention','Hollow needle, insertion, suction of the clouded lens, his claim and the debate.']],
sources:['US National Library of Medicine, "Islamic Culture and the Medical Arts": ophthalmology section on Ammar ibn Ali al-Mawsili.','C. T. Leffler et al., "Aspiration of cataract in 1815 in Philadelphia", Digital Journal of Ophthalmology (history of cataract aspiration).'],
accuracyNote:"Suction removal of cataracts was attempted in antiquity (2nd-century bronze instruments survive) and described by al-Razi. Ammar described his own hollow needle and claimed priority for it. Historians note that most of his case histories describe ordinary couching, so the reel keeps the debate in."};
const EP=(()=>{const {eo,cl,INK}=HX;
function needle(g,K,x,y,len,ang){g.save();g.translate(x,y);g.rotate(ang);g.fillStyle=K.steel(g,0,-10,0,10);g.fillRect(0,-8,len,16);g.fillStyle='#2a2f35';g.fillRect(0,-3,len,6);g.fillStyle=K.brass(g,0,-20,0,20);K.rr(g,len,-20,120,40,14);g.fill();g.restore();}
return{
drawModern(g,t,K){K.shadow(g,0,280,220,34,.5);g.fillStyle='#f5f5f0';K.rr(g,-200,-290,400,560,10);g.fill();g.strokeStyle='#ccc';g.lineWidth=3;g.stroke();
 [['E',120],['F P',80],['T O Z',58],['L P E D',42],['P E C F D',30],['E D F C Z P',22]].forEach(([s,sz],i)=>{K.text(g,s,0,-180+i*80+sz*.4,{font:`700 ${sz}px ${K.F.in}`,color:'#111',ls:sz*.25});});
 g.fillStyle='#d23c50';g.fillRect(-180,180,360,4);},
drawAncient(g,t,K){g.save();g.rotate(-.02);K.parchment(g,-270,-260,540,520,8);g.restore();g.save();g.translate(0,30);g.scale(.85,.85);g.strokeStyle=INK;g.lineWidth=3;[180,120,60].forEach(r=>{g.beginPath();g.arc(0,0,r,0,7);g.stroke();});g.beginPath();g.ellipse(-60,0,24,50,0,0,7);g.stroke();g.restore();K.scribble(g,-230,-230,460,2,30,4,INK,.8);},
drawProp(g,t,K){needle(g,K,-50,0,80,-.5);},
drawProblem(g,lt,K){HX.eye(g,K,-40,-10,1.2,1);const p=(Math.sin(lt*1.5)+1)/2;g.save();g.translate(-160+p*20,-160);needle(g,K,0,0,150,1.1);g.restore();
 K.label(g,'Couching: the lens is pushed aside, not removed',0,290,.95,'center',22);HX.q(g,K,360,-120,lt,140);},
drawInvention(g,step,sp,lt,K){
 if(step===0){needle(g,K,-380,0,520,0);g.save();g.globalAlpha*=eo(sp*2);g.strokeStyle=K.C.goldL;g.lineWidth=3;g.setLineDash([8,8]);g.strokeRect(-390,-40,560,80);g.restore();K.callout(g,-100,0,-200,-260,'Hollow bore',eo(sp*3),'left');K.label(g,'Metal tube, open at the tip',0,200,eo(sp*3-.6),'center',24);}
 else{const cl0=step>=2?1-eo(step===2?sp*1.4:1):1;HX.eye(g,K,40,-20,1.1,step>=2?cl0:1);const ins=step===1?eo(sp*1.6):1;g.save();needle(g,K,-420+ins*180,-20,240,0);g.restore();
  if(step>=2){for(let i=0;i<8;i++){const ph=((lt*.8+i/8)%1);g.fillStyle=`rgba(230,230,220,${.8*(1-ph)*(step===2?1-sp*.6:.3)})`;g.beginPath();g.arc(-80-ph*260,-20+(i%3-1)*4,6,0,7);g.fill();}}
  if(step===1)K.callout(g,-120,-20,-300,-300,'Inserted at the edge',eo(sp*3),'left');
  if(step===2)K.callout(g,-70,-20,-300,-300,'Cloudy lens drawn out',eo(sp*3),'left');
  if(step===3){g.save();g.globalAlpha*=eo(sp*2);K.parchment(g,-340,-340,680,150,9);g.restore();K.text(g,'"With this needle nobody preceded me."',0,-255,{font:`italic 600 36px ${K.F.cg}`,color:INK,a:eo(sp*2)});K.label(g,'Historians debate how often it worked',0,300,eo(sp*3-1),'center',22);}}
}};})();
