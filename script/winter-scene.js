/* Snowbound Room: decorative effects synced to the original Room.fire state. */
(function(){
 'use strict'; if(window.__winterSceneInstalled)return; window.__winterSceneInstalled=true;
 function mount(){
  if(!document.body||document.getElementById('winterScene'))return;
  var root=document.createElement('div');root.id='winterScene';root.setAttribute('aria-hidden','true');
  root.innerHTML='<div class="winter-art"></div><canvas class="winter-weather"></canvas><canvas class="winter-effects"></canvas><div class="winter-vignette"></div>';
  document.body.insertBefore(root,document.body.firstChild);
  var snow=root.querySelector('.winter-weather'),fx=root.querySelector('.winter-effects'),s=snow.getContext('2d'),c=fx.getContext('2d');
  var w=0,h=0,dpr=1,flakes=[],smoke=[],embers=[],last=0;
  function resize(){w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio||1,2);[snow,fx].forEach(function(el){el.width=w*dpr;el.height=h*dpr;el.style.width=w+'px';el.style.height=h+'px';el.getContext('2d').setTransform(dpr,0,0,dpr,0,0)});flakes=Array.from({length:Math.min(240,Math.floor(w/5))},function(){return{x:Math.random()*w,y:Math.random()*h,r:.7+Math.random()*2,v:.5+Math.random()*1.7,dx:(Math.random()-.5)*.55,a:.4+Math.random()*.5}})}
  addEventListener('resize',resize);resize();
  function inRoom(){return !!(window.Engine&&window.Room&&Engine.activeModule===Room)}
  function scenePoint(x,y){var scale=Math.max(w/1600,h/900);return{x:(w-1600*scale)/2+x*scale,y:(h-900*scale)/2+y*scale,scale:scale}}
  function fire(){try{return $SM.get('game.fire.value')||0}catch(e){return 0}}
  function frame(t){
   var dt=Math.min(40,t-(last||t));last=t;
   var active=inRoom(),level=active?fire():0;
   document.body.classList.toggle('winter-room',active);
   s.clearRect(0,0,w,h);flakes.forEach(function(p){p.y+=p.v*dt/16;p.x+=p.dx*dt/16+Math.sin(p.y*.008)*.12;if(p.y>h+3){p.y=-3;p.x=Math.random()*w}if(p.x<-3)p.x=w+3;if(p.x>w+3)p.x=-3;s.fillStyle='rgba(255,255,255,'+p.a+')';s.fillRect(p.x,p.y,p.r,p.r)});
   c.clearRect(0,0,w,h);
   if(active){
    var chimney=scenePoint(1038,150);if(Math.random()<.18)smoke.push({x:chimney.x+(Math.random()-.5)*chimney.scale*9,y:chimney.y,r:(2+Math.random()*4)*chimney.scale,a:.2});
    smoke.forEach(function(p){p.y-=.32*dt/16;p.x+=Math.sin(p.y*.022)*.2;p.r+=.012*dt;p.a-=.0018*dt/16;c.fillStyle='rgba(235,243,251,'+p.a+')';c.beginPath();c.arc(p.x,p.y,p.r,0,Math.PI*2);c.fill()});smoke=smoke.filter(function(p){return p.a>0});
    if(level>0){
     var hearth=scenePoint(800,465),x=hearth.x,y=hearth.y,scale=hearth.scale,rad=(24+level*11)*scale,g=c.createRadialGradient(x,y,2*scale,x,y,rad*2.8);
     g.addColorStop(0,'rgba(255,174,66,'+(.12+level*.075)+')');g.addColorStop(1,'rgba(255,130,38,0)');c.fillStyle=g;c.beginPath();c.ellipse(x,y,rad*2.8,rad*1.8,0,0,Math.PI*2);c.fill();
     c.save();c.translate(x,y);c.scale(scale*(.82+Math.random()*.36),scale*(.62+level*.16));c.shadowColor='#ff9a35';c.shadowBlur=(9+level*8)*scale;
     c.fillStyle='#dc5721';c.beginPath();c.moveTo(0,-34);c.bezierCurveTo(22,-13,18,1,10,13);c.bezierCurveTo(4,25,-12,24,-17,10);c.bezierCurveTo(-25,-8,-9,-23,0,-34);c.fill();
     c.fillStyle='#ffb43e';c.beginPath();c.moveTo(0,-25);c.bezierCurveTo(13,-9,10,3,5,13);c.bezierCurveTo(0,20,-8,15,-9,5);c.bezierCurveTo(-11,-5,-4,-17,0,-25);c.fill();
     c.fillStyle='#fff0ae';c.beginPath();c.moveTo(0,-13);c.bezierCurveTo(7,-3,5,7,1,12);c.bezierCurveTo(-4,15,-5,7,-4,2);c.bezierCurveTo(-4,-4,-2,-9,0,-13);c.fill();c.restore();
     if(Math.random()<.18+level*.08)embers.push({x:x+(Math.random()-.5)*24*scale,y:y-12*scale,a:1,v:(.6+Math.random()*1.2)*scale});
    }
    embers.forEach(function(p){p.y-=p.v;p.x+=(Math.random()-.5)*.7;p.a-=.025;c.fillStyle='rgba(255,191,100,'+p.a+')';c.fillRect(p.x,p.y,2,2)});embers=embers.filter(function(p){return p.a>0});
   }
   requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
