(function(){var seen=false,tgt=3;var S=[
{name:'Village Defence',diff:'easy',wins:3,opp:[['Gaon Raksha','Survive until wave 3 is cleared.',3],['Mandir Gate','Clear wave 3.',3],['River Bridge','Clear wave 4.',4]]},
{name:'Fort Defence',diff:'medium',wins:4,opp:[['Outer Wall','Clear wave 4.',4],['Gate House','Clear wave 4.',4],['Watch Tower','Clear wave 5.',5],['Inner Court','Clear wave 5.',5]]},
{name:'Kingdom Siege',diff:'hard',wins:4,opp:[['Border Pass','Clear wave 4.',4],['Dark Forest','Clear wave 5.',5],['Burning Town','Clear wave 5.',5],['Royal Road','Clear wave 6.',6]]},
{name:'Last Stand',diff:'hard',wins:5,opp:[['Siege One','Clear wave 5.',5],['Siege Two','Clear wave 6.',6],['Siege Three','Clear wave 6.',6],['Siege Four','Clear wave 7.',7],['Zombie King','Clear wave 8.',8]]}];
var V=VCareer.make({key:'vyntra-sword-career-v1',title:'SWORD FIGHT',intro:'Naam likho, club chuno. Har match me diye gaye wave tak zinda raho aur clear karo. Progress save hota hai.',stages:S,bestLabel:'score',
 goal:function(s){return s.diff.toUpperCase()+' enemies. Phir input chuno.'},
 begin:function(s,o){seen=false;tgt=o[2];var b=document.querySelector('#seg-diff button[data-d="'+s.diff+'"]');if(b)b.click()},
 toMenu:function(){var q=document.getElementById('btn-menu');if(q)q.click()},
 poll:function(){var G=TekSword.G;if(G.phase==='play')seen=true;if(!seen)return null;if(G.phase==='over'){seen=false;return {win:false,score:G.score,detail:'You fell on wave '+G.wave+' (needed '+tgt+' cleared).'}}if(G.phase==='play'&&G.wave>=tgt&&G.betweenWaves&&G.zombies.length===0){seen=false;var sc=G.score;G.phase='menu';return {win:true,score:sc,detail:'Wave '+tgt+' cleared! Score '+sc}}return null}});
window.SwordCareer=V;})();
