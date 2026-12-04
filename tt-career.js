/* TT Career + Friends Series layer. Uses only public TekTT hooks; no gameplay changes. */
(function(){
var KEY='vyntra-tt-career-v1';
var STAGES=[
{name:'Club League',diff:'easy',wins:3,opp:[['Rohan "Spinner" Verma','Local club rookie. Plays safe and slow.'],['Aman Chopra','Neighbourhood champ who loves long rallies.'],['Priya Nair','Quick wrist, but misses wide balls.']]},
{name:'State Open',diff:'medium',wins:4,opp:[['Karan Mehta','State junior finalist. Solid on both sides.'],['Neha Iyer','Fast hitter. Do not give her high balls.'],['Vikram Rao','Defensive wall. Keep the pressure on.'],['Sana Qureshi','State No.2. Counter-attacks well.']]},
{name:'National Championship',diff:'hard',wins:4,opp:[['Arjun Bhatt','National top-8. Quick return, smart placement.'],['Meera Kapoor','Pro spin player. Reads your paddle angle.'],['Dev Malhotra','Power player. One loose ball and he smashes.'],['Rhea Banerjee','National No.2. Almost no mistakes.']]},
{name:'World Tour',diff:'hard',wins:5,opp:[['Kenji Tanaka','Japan. Lightning reflexes.'],['Lukas Weber','Germany. Cool under pressure.'],['Chen Wei','China. World-class speed and spin.'],['Marco Silva','Brazil. Unpredictable shots.'],['Zhang Long','World No.1. The final boss.']]}
];
var CLUBS=['Delhi Smashers','Mumbai Spin Kings','Punjab Paddlers','Chennai Topspin','Kolkata Table Titans','Bengaluru Blitz'];
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(C))}catch(e){}}
var FK='vyntra-tt-friends-v1';function fl(){try{return JSON.parse(localStorage.getItem(FK)||'null')||{m:[0,0],s:[0,0]}}catch(e){return {m:[0,0],s:[0,0]}}}var F=fl();function fsave(){try{localStorage.setItem(FK,JSON.stringify(F))}catch(e){}}var RIV=[[0,'Rookie Rivals'],[1,'Club Rivals'],[3,'State Rivals'],[6,'National Rivals'],[10,'World Tour Rivals']];function riv(){var n=F.s[0]+F.s[1],r=RIV[0][1];RIV.forEach(function(x){if(n>=x[0])r=x[1]});return r}var C=load();var active=false,done=false,series={wins:[0,0],best:3,matches:0};
var css=document.createElement('style');css.textContent='#ttc{position:fixed;inset:0;z-index:300;background:#070d18f2;color:#eaf;display:none;flex-direction:column;align-items:center;justify-content:center;font:17px system-ui;text-align:center;padding:16px;overflow:auto}#ttc.on{display:flex}#ttc button{display:block;width:290px;margin:8px auto;padding:14px;border:0;border-radius:12px;font:800 17px system-ui;background:#2de08a;color:#04160c}#ttc button.alt{background:#182238;color:#dde;border:1px solid #345}#ttc input,#ttc select{font-size:18px;padding:10px;margin:6px;border-radius:8px;border:0;width:260px}#ttc p{max-width:420px;color:#bcd}#ttser{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:20;background:#0a1527e8;color:#aaffd5;padding:6px 10px;border-radius:8px;font:13px system-ui;display:none}@media(min-width:601px){#ttser{left:400px;transform:none;max-width:195px;font-size:12px}}@media(max-width:600px){#ttser{bottom:150px;left:12px;transform:none;font-size:11px;max-width:205px;padding:3px 6px}}';document.head.appendChild(css);
var ov=document.createElement('div');ov.id='ttc';document.body.appendChild(ov);
var LEAGUE=new URLSearchParams(location.search).get('league')==='1';var LG=VLeague.make('vyntra-tt-league-v1','match'),asked=false;ser=document.createElement('div');ser.id='ttser';ser.style.pointerEvents='auto';ser.style.cursor='pointer';ser.onclick=function(){if(LEAGUE)VLeague.panel(LG)};document.body.appendChild(ser);
function el(h){ov.innerHTML=h;ov.classList.add('on')}
function hide(){ov.classList.remove('on')}
function stageInfo(){var s=STAGES[Math.min(C.stage,STAGES.length-1)];return s}
function home(){
 if(!C||!C.name){el('<h1>TT CAREER</h1><p>Naam likho, club chuno, aur Club League se World Tour tak jao.</p><input id="cn" placeholder="Your name" maxlength="14"><select id="cc">'+CLUBS.map(function(c){return'<option>'+c+'</option>'}).join('')+'</select><button id="cstart">START CAREER</button><button class="alt" id="cback">BACK</button>');
  document.getElementById('cstart').onclick=function(){var n=document.getElementById('cn').value.trim();if(!n)return;C={name:n,club:document.getElementById('cc').value,stage:0,wins:0,total:0,losses:0,champ:0};save();home()};
  document.getElementById('cback').onclick=hide;return}
 var s=stageInfo(),o=s.opp[Math.min(C.wins,s.opp.length-1)],finished=C.stage>=STAGES.length;
 if(finished){s=STAGES[STAGES.length-1];o=s.opp[(C.champ)%s.opp.length]}
 el('<h1>'+C.name+' - '+C.club+'</h1><p>'+(finished?'WORLD CHAMPION! Title defences: '+C.champ:'Stage '+(C.stage+1)+'/'+STAGES.length+': <b>'+s.name+'</b><br>Wins this stage: '+C.wins+' / '+s.wins)+'<br>Career: '+C.total+' wins, '+C.losses+' losses</p><p>Next opponent: <b>'+o[0]+'</b><br>'+o[1]+'<br>Difficulty: '+s.diff.toUpperCase()+'</p><button id="cplay">PLAY NEXT MATCH</button><button class="alt" id="creset">RESET CAREER</button><button class="alt" id="cback">BACK</button>');
 document.getElementById('cplay').onclick=function(){begin(s,o)};
 document.getElementById('creset').onclick=function(){if(confirm('Reset TT career?')){C=null;try{localStorage.removeItem(KEY)}catch(e){}home()}};
 document.getElementById('cback').onclick=hide;
}
function begin(s,o){hide();var T=window.TekTT;T.SET.diff=s.diff;T.SET.mode='match';active=true;done=false;C.opp=o[0];document.getElementById('btn-play').click();var b=document.getElementById('serve-ind');}
function result(win){
 var s=stageInfo(),msg;
 if(win){C.total++;if(C.stage>=STAGES.length)C.champ++;else{C.wins++;if(C.wins>=s.wins){C.stage++;C.wins=0;msg=C.stage>=STAGES.length?'YOU ARE WORLD CHAMPION!':'STAGE CLEARED! Next: '+STAGES[C.stage].name}else msg='Win! '+C.wins+'/'+s.wins+' in '+s.name}}
 else{C.losses++;msg='Lost to '+C.opp+'. Try again - the stage progress is kept.'}
 save();
 el('<h1>'+(win?'YOU WIN':'YOU LOSE')+' vs '+C.opp+'</h1><p>'+(msg||'Title defended!')+'</p><button id="cnext">CAREER MENU</button><button class="alt" id="cmain">TT MENU</button>');
 document.getElementById('cnext').onclick=function(){home()};
 document.getElementById('cmain').onclick=function(){hide();var q=document.getElementById('btn-quit');if(q)q.click()};
}
function injectBtn(){var m=document.getElementById('screen-menu');if(!m||document.getElementById('btn-career'))return;var b=document.createElement('button');b.id='btn-career';b.className='mbtn';b.style.cssText='background:#d18a1f;color:#111';b.textContent='CAREER MODE';b.onclick=function(){home()};var ref=document.getElementById('btn-dual');m.insertBefore(b,ref);}
injectBtn();
setInterval(function(){
 var T=window.TekTT;if(!T||!T._dualState)return;var G=T._dualState();
 if(G.dual){ // friends series
  ser.style.display='block';if(LEAGUE&&!LG.named()&&!asked){asked=true;VLeague.ask(LG)}ser.textContent=(series.tag&&Date.now()<series.until)?series.tag:(LEAGUE?LG.line()+' | tap for league':'SERIES (best of '+series.best+') P1 '+series.wins[0]+' : '+series.wins[1]+' P2 | '+riv()+' | SAVED: matches '+F.m[0]+'-'+F.m[1]+', series '+F.s[0]+'-'+F.s[1]);
  if(G.phase==='gameover'&&G.match&&G.match.over&&G._serFor!==G.match){G._serFor=G.match;var w=G.match.winner==='you'?0:1;series.wins[w]++;series.matches++;F.m[w]++;fsave();if(LEAGUE)VLeague.result(LG,LG.record(w));var need=Math.ceil(series.best/2);
   if(series.wins[w]>=need){F.s[w]++;fsave();var tag='PLAYER '+(w+1)+' WINS THE SERIES '+series.wins.join(':')+' - now '+riv();series.tag=tag;series.until=Date.now()+15000;ser.textContent=tag;series.wins=[0,0];series.matches=0}}
  return}
 ser.style.display='none';
 if(active&&!done&&G.phase==='gameover'&&G.match&&G.match.over){done=true;active=false;setTimeout(function(){result(G.match.winner==='you')},1800)}
},400);
window.TTCareer={_state:function(){return {LG:LG,F:F,C:C,active:active,series:series}},_stages:STAGES};
})();
