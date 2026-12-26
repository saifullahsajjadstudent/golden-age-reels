const CONFIG={insetLeft:1,episodeNumber:28,slug:'food-chains',inventionName:'Food Chains',inventionTitle:'Who eats whom',inventorName:'Al-Jahiz',inventorFullName:'Abu Uthman Amr ibn Bahr al-Jahiz',inventorArabic:'الجاحظ',century:'9th Century',city:'Basra',portrait:{turban:1,beard:1.1},
hookAncientCaption:'Basra · 9th century',problemTitle:'Animals as a list',
legacyCities:[{name:'Basra',lon:47.8,lat:30.5,note:'born c. 776',align:'right',dy:36},{name:'Baghdad',lon:44.4,lat:33.3,note:'Book of Animals, 9th c.',align:'right',dy:-14},{name:'Oxford',lon:-1.26,lat:51.75,note:'Elton names food chains, 1927',align:'left',dy:40}],
todayLine:'Ecology still asks: who eats whom?',endCredit:'Al-Jahiz · Basra · 9th century',nextTeaser:'Decimal Fractions',outroLine:'Which invention should be No. 031?',
shotList:[['Hook','A nature documentary frame morphs into a manuscript animal page.'],['Invention','Mosquito, fly, bird, larger bird: every animal is food for another.']],
sources:['Frank N. Egerton, "A History of the Ecological Sciences, Part 6: Arabic Language Science", Bulletin of the Ecological Society of America 83(2), 2002.','Al-Jahiz, "Kitab al-Hayawan" (Book of Animals), 9th century.'],
accuracyNote:'Egerton describes al-Jahiz as giving one of the earliest descriptions of a food chain. The term and the modern theory came from Charles Elton in 1927.'};
const EP=(()=>{const {eo,cl,INK}=HX;
function bug(g,x,y,s,c,lt){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.beginPath();g.ellipse(0,0,24,10,0,0,7);g.fill();g.fillStyle='rgba(220,235,255,.6)';const f=Math.sin(lt*30)*.4;g.beginPath();g.ellipse(-4,-14,14,6,-.6+f,0,7);g.fill();g.beginPath();g.ellipse(6,-14,14,6,.6-f,0,7);g.fill();g.restore();}
function bird(g,x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.beginPath();g.ellipse(0,0,60,30,0,0,7);g.fill();g.beginPath();g.arc(50,-20,22,0,7);g.fill();g.fillStyle='#e8a030';g.beginPath();g.moveTo(70,-22);g.lineTo(96,-16);g.lineTo(70,-12);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(-50,0);g.lineTo(-100,-20);g.lineTo(-100,20);g.fill();g.beginPath();g.moveTo(-10,-10);g.lineTo(-40,-60);g.lineTo(20,-14);g.fill();g.restore();}
const CH=[['Mosquito',(g,x,y,lt)=>bug(g,x,y,1.8,'#9aa0a8',lt)],['Fly',(g,x,y,lt)=>bug(g,x,y,2.4,'#6a9a7a',lt)],['Small bird',(g,x,y)=>bird(g,x,y,.85,'#b08860')],['Bigger bird',(g,x,y)=>bird(g,x,y,1.05,'#8a6a4a')]];
return{
drawModern(g,t,K){g.save();K.rr(g,-290,-260,580,500,30);g.clip();g.fillStyle='#3e6a3a';g.fillRect(-300,-300,600,600);g.fillStyle='#87b8d8';g.fillRect(-300,-300,600,220);bird(g,-60+Math.sin(t)*30,-150,1.1,'#6a4a2a');g.fillStyle='#2a4a2a';for(let i=0;i<8;i++){g.beginPath();g.ellipse(-280+i*80,240,60,140,0,0,7);g.fill();}g.restore();g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=3;K.rr(g,-290,-260,580,500,30);g.stroke();g.fillStyle='#d23c3c';g.beginPath();g.arc(240,-220,10,0,7);g.fill();},
drawAncient(g,t,K){g.save();g.rotate(-.02);K.parchment(g,-260,-260,520,520,53);g.restore();g.save();g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.ellipse(-20,40,100,50,0,0,7);g.stroke();g.beginPath();g.arc(70,0,34,0,7);g.stroke();g.restore();K.scribble(g,-220,-230,440,3,30,13,INK,.8);},
drawProp(g,t,K){bug(g,0,0,1.2,'#d9c9a3',t);},
drawProblem(g,lt,K){K.parchment(g,-300,-240,460,460,13);['Lion','Camel','Bee','Hawk','Fish','Ant'].forEach((n,i)=>{K.text(g,`${i+1}.  ${n}`,-260,-170+i*64,{font:`600 34px ${K.F.cg}`,color:INK,align:'left'});});HX.q(g,K,330,40,lt);K.label(g,'Described one by one',0,300,.95,'center',22);},
drawInvention(g,step,sp,lt,K){const xs=[-340,-115,110,320];
 for(let i=0;i<=step;i++){const v=i===step?eo(sp*2.5):1;g.save();g.globalAlpha*=v;CH[i][1](g,xs[i],-30+(i<2?Math.sin(lt*3+i)*10:0),lt);K.label(g,CH[i][0],xs[i],120,1,'center',22);g.restore();if(i>0)K.arrow(g,xs[i-1]+50,-30,xs[i]-70,-30,v,1,K.C.goldL);}
 if(step===3)K.label(g,'Every animal is food for another',0,300,eo(sp*3-.5),'center',26);
 else K.label(g,['The smallest hunter','Then hunted','And hunted again'][step],0,300,eo(sp*3),'center',24);
}};})();
