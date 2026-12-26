const CONFIG={insetLeft:1,episodeNumber:24,slug:'contagion',inventionName:'Contagion',inventionTitle:'Following the evidence',inventorName:'Ibn al-Khatib',inventorFullName:'Lisan al-Din Ibn al-Khatib',inventorArabic:'لسان الدين ابن الخطيب',century:'14th Century',city:'Granada',portrait:{turban:1.1,beard:1},
hookAncientCaption:'Granada · 14th century',problemTitle:'Bad air, or the stars?',
legacyCities:[{name:'Granada',lon:-3.6,lat:37.2,note:'plague treatise, 14th c.',align:'left',dy:-40},{name:'Almería',lon:-2.5,lat:36.8,note:'Ibn Khatima, similar ideas',align:'left',dy:40},{name:'Ragusa',lon:18.1,lat:42.6,note:'quarantine law, 1377',align:'left',dy:-14}],
todayLine:'Epidemiology starts with the same question.',endCredit:'Ibn al-Khatib · Granada · 14th century',nextTeaser:'The Pharmacopoeia',outroLine:'Which invention should be No. 031?',
shotList:[['Hook','A microscope morphs into a manuscript page.'],['Invention','Houses map: spread along people and objects, a ship infects a port, an isolated tent stays well.']],
sources:['W. B. Ober and N. Aloush, "The plague at Granada, 1348–1349: Ibn al-Khatib and ideas of contagion", Bulletin of the New York Academy of Medicine 58(4), 1982.','Ibn al-Khatib, "Muqni\'at al-Sa\'il \'an al-Marad al-Ha\'il", Escorial MS Arabic 1785.'],
accuracyNote:"Ibn al-Khatib argued for contagion from observation, centuries before germ theory. He did not know about microbes. Ragusa's 1377 quarantine law is shown as a parallel development of the same era, not as a result of his treatise."};
const EP=(()=>{const {eo,cl,INK}=HX;
const HS=[];for(let r=0;r<4;r++)for(let c=0;c<6;c++)HS.push([-330+c*130,-240+r*130]);
function house(g,K,x,y,c){g.fillStyle=c;g.beginPath();g.moveTo(x-40,y+40);g.lineTo(x-40,y-10);g.lineTo(x,y-45);g.lineTo(x+40,y-10);g.lineTo(x+40,y+40);g.closePath();g.fill();}
return{
drawModern(g,t,K){K.shadow(g,0,270,220,34,.5);g.fillStyle='#e8eef2';K.rr(g,-160,200,320,60,10);g.fill();g.fillStyle='#2c3036';g.fillRect(-40,-40,60,240);g.save();g.translate(0,-60);g.rotate(-.35);g.fillStyle=K.steel(g,-40,0,40,0);K.rr(g,-40,-220,80,260,20);g.fill();g.fillStyle='#111';g.fillRect(-26,-260,52,40);g.restore();g.fillStyle='#1a1d20';g.fillRect(-120,60,200,26);g.fillStyle='#e8eef2';g.beginPath();g.arc(60,120,40,0,7);g.fill();},
drawAncient(g,t,K){HX.page(g,K,-260,-260,520,520,31,12,-.02);},
drawProp(g,t,K){g.fillStyle='#D9C9A3';g.beginPath();g.moveTo(-30,30);g.lineTo(-30,-5);g.lineTo(0,-30);g.lineTo(30,-5);g.lineTo(30,30);g.closePath();g.fill();},
drawProblem(g,lt,K){HS.slice(6,18).forEach(([x,y])=>house(g,K,x,y+60,'#CDBB96'));for(let i=0;i<5;i++){g.fillStyle=`rgba(120,140,90,${.25+.1*Math.sin(lt+i)})`;g.beginPath();g.ellipse(-250+i*130+Math.sin(lt*.5+i)*20,-200,120,50,0,0,7);g.fill();}K.text(g,'✦',300,-250,{font:`700 60px ${K.F.in}`,color:K.C.goldL});HX.q(g,K,330,40,lt,130);K.label(g,'Blamed on bad air, or the stars',0,300,.95,'center',22);},
drawInvention(g,step,sp,lt,K){
 const inf=new Set();const path=[0,1,7,8,14,20,21];
 if(step>=1){const k=step===1?Math.floor(eo(sp*1.3)*path.length):path.length;for(let i=0;i<k;i++)inf.add(path[i]);}
 if(step>=2){[5,11].forEach(i=>inf.add(i));}
 HS.forEach(([x,y],i)=>{if(step>=2&&(i===5||i===11))return;house(g,K,x,y,inf.has(i)?'#a33a4a':'#CDBB96');});
 if(step===0){const R=K.rng(4);HS.forEach(([x,y],i)=>{if(R()<.3){g.fillStyle=K.C.goldL;g.beginPath();g.arc(x+30,y-40,8,0,7);g.fill();}});K.label(g,'Who fell ill, and when?',0,330,eo(sp*3),'center',24);}
 if(step===1){const k=Math.min(path.length-1,Math.floor(eo(sp*1.3)*path.length));const [x,y]=HS[path[k]];HX.person(g,x+40,y+20,.3,K.C.goldL);g.fillStyle='#8a6a3a';g.fillRect(x+50,y,20,16);K.label(g,'People, clothes, objects',0,330,1,'center',24);}
 if(step===2){g.fillStyle='rgba(60,120,140,.5)';g.fillRect(250,-330,210,260);const bx=440-eo(sp*1.5)*110;g.fillStyle='#7a5232';g.beginPath();g.moveTo(bx-60,-180);g.lineTo(bx+60,-180);g.lineTo(bx+40,-150);g.lineTo(bx-40,-150);g.closePath();g.fill();g.strokeStyle='#D9C9A3';g.lineWidth=4;g.beginPath();g.moveTo(bx,-180);g.lineTo(bx,-260);g.stroke();g.fillStyle='#EFE4C8';g.beginPath();g.moveTo(bx,-255);g.lineTo(bx+40,-200);g.lineTo(bx,-200);g.fill();if(sp>.6){g.fillStyle='rgba(163,58,74,.7)';g.fillRect(250,-330,30,260);}K.label(g,'A ship arrives',330,-30,1,'center',22);}
 if(step===3){g.fillStyle='rgba(217,201,163,.15)';g.fillRect(250,-340,210,280);g.fillStyle='#4f7d45';g.beginPath();g.moveTo(305,-100);g.lineTo(355,-200);g.lineTo(405,-100);g.closePath();g.fill();K.glow(g,355,-150,90,.6,'120,220,140');K.label(g,'Isolated',355,-30,eo(sp*3),'center',22);}
}};})();
