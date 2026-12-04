/* VYNTRA saved Career layer for Air Hockey / Bowling / Sword. Uses only public hooks; no gameplay changes. */
window.VCareer=(function(){
var CLUBS=['Delhi Dragons','Mumbai Mavericks','Punjab Panthers','Chennai Chargers','Kolkata Knights','Bengaluru Blazers'];
function make(cfg){
 var C=null;try{C=JSON.parse(localStorage.getItem(cfg.key)||'null')}catch(e){}
 function save(){try{localStorage.setItem(cfg.key,JSON.stringify(C))}catch(e){}}
 var css=document.createElement('style');css.textContent='#vcr{position:fixed;inset:0;z-index:300;background:#070d18;color:#eaf;display:none;flex-direction:column;align-items:center;justify-content:center;font:16px system-ui;text-align:center;padding:16px;overflow:auto}#vcr.on{display:flex}#vcr h1{margin:6px 0;font-size:24px}#vcr p{max-width:420px;color:#b9c3da;margin:6px}#vcr button,#vcr input,#vcr select{padding:12px 16px;margin:6px;border-radius:10px;border:0;font:700 15px system-ui;min-width:220px}#vcr button{background:#d18a1f;color:#111;cursor:pointer}#vcr button.alt{background:#2a3350;color:#eaf}';document.head.appendChild(css);
 var ov=document.createElement('div');ov.id='vcr';document.body.appendChild(ov);
 var active=false,cur=null;
 function el(h){ov.innerHTML=h;ov.classList.add('on')}function hide(){ov.classList.remove('on')}
 function stage(){return cfg.stages[Math.min(C.stage,cfg.stages.length-1)]}
 function home(){
  if(!C||!C.name){el('<h1>'+cfg.title+' CAREER</h1><p>'+cfg.intro+'</p><input id="vn" placeholder="Your name" maxlength="14"><select id="vc">'+CLUBS.map(function(c){return '<option>'+c+'</option>'}).join('')+'</select><button id="vs">START CAREER</button><button class="alt" id="vb">BACK</button>');
   document.getElementById('vs').onclick=function(){var n=document.getElementById('vn').value.trim();if(!n)return;C={name:n,club:document.getElementById('vc').value,stage:0,wins:0,total:0,losses:0,champ:0,best:0};save();home()};document.getElementById('vb').onclick=function(){if(cfg.backHref)location.href=cfg.backHref;else hide};return}
  var fin=C.stage>=cfg.stages.length,s=stage(),o=s.opp[(fin?C.champ:C.wins)%s.opp.length];
  el('<h1>'+C.name+' - '+C.club+'</h1><p>'+(fin?'CAREER CHAMPION! Title defences: '+C.champ:'Stage '+(C.stage+1)+'/'+cfg.stages.length+': <b>'+s.name+'</b><br>Wins this stage: '+C.wins+' / '+s.wins)+'</p><p>Next: <b>'+o[0]+'</b><br>'+o[1]+'<br>'+cfg.goal(s,o)+'</p><p>Matches won '+C.total+' | lost '+C.losses+(C.best?' | best '+cfg.bestLabel+': '+C.best:'')+'</p><button id="vp">PLAY NEXT MATCH</button><button class="alt" id="vr">RESET CAREER</button><button class="alt" id="vb">BACK</button>');
  document.getElementById('vp').onclick=function(){hide();active=true;cur={s:s,o:o};cfg.begin(s,o)};
  document.getElementById('vr').onclick=function(){if(confirm('Reset '+cfg.title+' career?')){C=null;try{localStorage.removeItem(cfg.key)}catch(e){}home()}};
  document.getElementById('vb').onclick=function(){if(cfg.backHref)location.href=cfg.backHref;else hide};
 }
 function result(res){
  active=false;var s=cur.s,msg;
  if(res.score!==undefined&&res.score>(C.best||0)){C.best=res.score}
  if(res.win){C.total++;if(C.stage>=cfg.stages.length)C.champ++;else{C.wins++;if(C.wins>=s.wins){C.stage++;C.wins=0;msg=C.stage>=cfg.stages.length?'YOU ARE CAREER CHAMPION!':'STAGE CLEARED! Next: '+cfg.stages[C.stage].name}else msg='Win! '+(s.wins-C.wins)+' more to clear '+s.name+'.'}}
  else{C.losses++;msg='Not this time vs '+cur.o[0]+'. Stage progress is kept - try again.'}
  save();
  el('<h1>'+(res.win?'YOU WIN':'YOU LOSE')+' vs '+cur.o[0]+'</h1><p>'+(res.detail||'')+'</p><p>'+(msg||'Title defended!')+'</p><button id="vn2">CAREER MENU</button><button class="alt" id="vm">GAME MENU</button>');
  document.getElementById('vn2').onclick=home;document.getElementById('vm').onclick=function(){hide();cfg.toMenu&&cfg.toMenu()};
 }
 function injectBtn(){var m=document.getElementById('screen-menu');if(!m||document.getElementById('btn-career'))return;var b=document.createElement('button');b.id='btn-career';b.className='mbtn';b.style.cssText='background:#d18a1f;color:#111';b.textContent='CAREER MODE';b.onclick=home;m.insertBefore(b,m.querySelector('.mbtn')||m.firstChild)}
 injectBtn();
 setInterval(function(){if(!active)return;var r=cfg.poll();if(r){active=false;setTimeout(function(){result(r)},1200)}},400);
 if(new URLSearchParams(location.search).get('career')==='1')setTimeout(home,600);
 return {home:home,_state:function(){return {C:C,active:active}},stages:cfg.stages};
}
return {make:make};
})();
