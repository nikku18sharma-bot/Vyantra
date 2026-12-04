/* VYNTRA Friends League: two humans, own team names, 4 stages, first to 3 match wins (ties don't count; after 5 matches level -> decider). Saved in this browser. */
(function(){
var STAGES=['Club League','State League','National League','World League'],NEED=3,PLAYED=5;
function make(key,unit){
 var S;try{S=JSON.parse(localStorage.getItem(key)||'null')}catch(e){S=null}
 S=S||{names:['',''],stage:0,m:[],trophies:[0,0],hist:[]};
 function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch(e){}}
 function wins(){var w=[0,0];S.m.forEach(function(x){if(x===0||x===1)w[x]++});return w}
 function nm(i){return S.names[i]||('Player '+(i+1))}
 var L={S:S,STAGES:STAGES,named:function(){return !!(S.names[0]&&S.names[1])},nm:nm,wins:wins,
  line:function(){var w=wins();return STAGES[S.stage]+' '+(S.m.length>=PLAYED?'DECIDER':unit+' '+(S.m.length+1)+'/'+PLAYED)+' | '+nm(0)+' '+w[0]+' - '+w[1]+' '+nm(1)+' | trophies '+S.trophies[0]+'-'+S.trophies[1]},
  record:function(r){ // r: 0 = P1 won, 1 = P2 won, -1 = tie
   S.m.push(r);var w=wins(),ev={stage:S.stage,result:r,wins:w.slice(),champion:-1};
   var win=-1;if(w[0]>=NEED||w[1]>=NEED)win=w[0]>w[1]?0:1;else if(S.m.length>=PLAYED&&w[0]!==w[1])win=w[0]>w[1]?0:1;
   if(win>=0){S.trophies[win]++;S.hist.push({stage:STAGES[S.stage],champ:nm(win),score:w.join('-')});ev.champion=win;ev.stageName=STAGES[S.stage];ev.grand=S.stage===STAGES.length-1;S.m=[];if(S.stage<STAGES.length-1)S.stage++;}
   save();return ev},
  reset:function(){S.names=['',''];S.stage=0;S.m=[];S.trophies=[0,0];S.hist=[];save()},
  setNames:function(a,b){S.names=[a.trim().slice(0,16)||'Player 1',b.trim().slice(0,16)||'Player 2'];save()}};
 return L}
var css=document.createElement('style');css.textContent='#vl{position:fixed;inset:0;z-index:2000;background:#050a14f4;color:#eaf;display:none;flex-direction:column;align-items:center;justify-content:center;font:16px system-ui;text-align:center;padding:14px;overflow:auto}#vl.on{display:flex}#vl button{display:block;width:260px;margin:7px auto;padding:12px;border:0;border-radius:12px;font:800 16px system-ui;background:#2de08a;color:#04160c}#vl button.alt{background:#182238;color:#dde;border:1px solid #345}#vl input{font-size:18px;padding:9px;margin:5px;border-radius:8px;border:0;width:230px}#vl p{max-width:420px;color:#bcd;margin:6px}';document.head.appendChild(css);
var ov;function box(h){if(!ov){ov=document.createElement('div');ov.id='vl';document.body.appendChild(ov)}ov.innerHTML=h;ov.classList.add('on');return ov}
function close(){if(ov)ov.classList.remove('on')}
function ask(L,cb){box('<h2>FRIENDS LEAGUE</h2><p>Name your teams. Win 3 matches to take the trophy and unlock the next league.</p><input id="vl-a" placeholder="Player 1 team" maxlength="16"><input id="vl-b" placeholder="Player 2 team" maxlength="16"><button id="vl-go">START LEAGUE</button>');
 ov.querySelector('#vl-go').onclick=function(){L.setNames(ov.querySelector('#vl-a').value,ov.querySelector('#vl-b').value);close();cb&&cb()}}
function panel(L){var S=L.S,h='<h2>'+L.STAGES[S.stage]+'</h2><p>'+L.line()+'</p><p>Played: '+(S.m.map(function(x){return x<0?'T':'P'+(x+1)}).join(' ')||'none yet')+'</p><p>'+(S.hist.length?'Past champions: '+S.hist.slice(-6).map(function(x){return x.stage+': '+x.champ+' ('+x.score+')'}).join(' | '):'No trophies yet.')+'</p><button id="vl-x">CLOSE</button><button class="alt" id="vl-r">RESET LEAGUE (names + trophies)</button>';
 box(h);ov.querySelector('#vl-x').onclick=close;ov.querySelector('#vl-r').onclick=function(){if(confirm('Reset the whole league? Trophies will be erased.')){L.reset();ask(L)}}}
function result(L,ev,unit){if(ev.champion<0)return;box('<h2>'+(ev.grand?'WORLD LEAGUE CHAMPION!':ev.stageName.toUpperCase()+' WON!')+'</h2><p>'+L.nm(ev.champion)+' takes the trophy ('+ev.wins.join(' - ')+').</p><p>'+(ev.grand?'Top league done. Keep playing to defend it.':'Next: '+L.STAGES[L.S.stage]+'. Win 3 again.')+'</p><button id="vl-x">CONTINUE</button>');ov.querySelector('#vl-x').onclick=close}
window.VLeague={make:make,ask:ask,panel:panel,result:result};
})();
