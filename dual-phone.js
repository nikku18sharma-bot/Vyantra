/* Two independent phone connections. The display owns physics. */
window.VyntraDual=function(game,receive,status){
var peers=[],connections=[],codes=[],prefix='vyntra2-'+game+'-';
function begin(){return Promise.all([0,1].map(function(i){return new Promise(function(resolve,reject){
var code=String(1000+Math.floor(Math.random()*9000));codes[i]=code;
var p=new Peer(prefix+(i+1)+'-'+code,{config:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},{urls:'turn:openrelay.metered.ca:443',username:'openrelayproject',credential:'openrelayproject'}]}});peers[i]=p;
p.on('open',function(){status(i,'code',code);resolve(code)});p.on('error',function(e){status(i,'error',e.type);reject(e)});
p.on('connection',function(c){if(connections[i]&&connections[i].open){c.close();return}connections[i]=c;c.on('open',function(){status(i,'connected',code);c.send({t:'settings',actShow:true})});c.on('data',function(m){receive(i,m)});c.on('close',function(){status(i,'disconnected',code)})});
})}))}
return{send:function(i,m){if(connections[i]&&connections[i].open)connections[i].send(m)},begin:begin,close:function(){peers.forEach(p=>p&&p.destroy())},codes:codes};
};
