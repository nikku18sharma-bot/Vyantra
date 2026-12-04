(function(){var seen=false;var S=[
{name:'Club League',diff:'easy',wins:3,opp:[['Rohan Verma','Rival score 60',60],['Aman Chopra','Rival score 70',70],['Priya Nair','Rival score 80',80]]},
{name:'State Open',diff:'medium',wins:4,opp:[['Karan Mehta','Rival score 100',100],['Neha Iyer','Rival score 110',110],['Vikram Rao','Rival score 120',120],['Isha Sen','Rival score 130',130]]},
{name:'National Championship',diff:'hard',wins:4,opp:[['Arjun Bhatt','Rival score 130',130],['Meera Kapoor','Rival score 140',140],['Dev Malhotra','Rival score 150',150],['Zoya Khan','Rival score 160',160]]},
{name:'World Tour',diff:'hard',wins:5,opp:[['Kenji Tanaka','Rival score 170',170],['Lukas Weber','Rival score 180',180],['Chen Wei','Rival score 190',190],['Marco Silva','Rival score 200',200],['Ivan Petrov','Rival score 220',220]]}];
var V=VCareer.make({key:'vyntra-bowling-career-v1',title:'BOWLING',intro:'Naam likho, club chuno. Har match me 10 frames - rival ka score beat karo. Progress save hota hai.',stages:S,bestLabel:'score',
 goal:function(s,o){return 'Score '+o[2]+'+ in 10 frames to win ('+s.diff.toUpperCase()+' lane). Phir input chuno.'},
 begin:function(s){seen=false;var b=document.querySelector('#seg-diff button[data-d="'+s.diff+'"]');if(b)b.click()},
 toMenu:function(){var q=document.getElementById('btn-menu');if(q)q.click()},
 poll:function(){var T=TekBowling,G=T.G;if(G.phase==='ready'||G.phase==='rolling')seen=true;if(seen&&G.phase==='over'){seen=false;var sc=T.score(G.rolls),tg=V._target();return {win:sc>=tg,score:sc,detail:'You scored '+sc+' (needed '+tg+')'}}return null}});
V._target=function(){var C=V._state().C,s=S[Math.min(C.stage,S.length-1)];return s.opp[(C.stage>=S.length?C.champ:C.wins)%s.opp.length][2]};
window.BowlCareer=V;})();
