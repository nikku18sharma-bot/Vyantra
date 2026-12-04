(function(){var seen=false;var S=[
{name:'Club League',diff:'easy',wins:3,opp:[['Rohan Verma','Local club rookie.'],['Aman Chopra','Neighbourhood champ.'],['Priya Nair','Quick wrists.']]},
{name:'State Open',diff:'medium',wins:4,opp:[['Karan Mehta','State junior finalist.'],['Neha Iyer','Fast hitter.'],['Vikram Rao','Defensive wall.'],['Isha Sen','Reads your angles.']]},
{name:'National Championship',diff:'hard',wins:4,opp:[['Arjun Bhatt','National top-8.'],['Meera Kapoor','Smart placement.'],['Dev Malhotra','Power shots.'],['Zoya Khan','Cool under pressure.']]},
{name:'World Tour',diff:'hard',wins:5,opp:[['Kenji Tanaka','Japan. Lightning reflexes.'],['Lukas Weber','Germany.'],['Chen Wei','China. World-class.'],['Marco Silva','Brazil.'],['Ivan Petrov','Russia. Final boss.']]}];
var V=VCareer.make({key:'vyntra-air-career-v1',backHref:'play-mode.html?game=air',title:'AIR HOCKEY',intro:'Naam likho, club chuno, Club League se World Tour tak jao. Progress save hota hai.',stages:S,bestLabel:'goal gap',
 goal:function(s){return 'First to 7 goals wins ('+s.diff.toUpperCase()+' AI). Phir input chuno (mouse ya phone).'},
 begin:function(s){seen=false;var T=window.TekHockey;var b=document.querySelector('#seg-diff button[data-d="'+s.diff+'"]');if(b)b.click();var bs=document.getElementById('basic');if(bs)bs.click();},
 toMenu:function(){var q=document.getElementById('btn-menu');if(q)q.click()},
 poll:function(){var G=TekHockey.G;if(G.dual)return null;if(G.phase==='play'||G.phase==='serve')seen=true;if(seen&&G.phase==='over'){seen=false;return {win:G.you>G.ai,score:G.you-G.ai>0?G.you-G.ai:undefined,detail:'Final: YOU '+G.you+' : '+G.ai+' AI'}}return null}});
window.AirCareer=V;})();
