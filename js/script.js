(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ambience */
var lights=$('#lights'),n=Math.ceil(window.innerWidth/42);
for(var i=0;i<=n;i++){var b=document.createElement('span');b.className='bulb';
  b.style.left=(i/n*100)+'%';b.style.top=(22+Math.sin(i*1.1)*10+Math.abs(Math.sin(i/n*Math.PI))*24)+'px';
  b.style.animationDelay=(i%5)*.6+'s';lights.appendChild(b)}
var stars=$('#stars');
for(var j=0;j<14;j++){var s=document.createElement('i');s.textContent=j%3?'✦':'✧';
  s.style.left=Math.random()*96+'%';s.style.top=(12+Math.random()*80)+'%';
  s.style.fontSize=(10+Math.random()*12)+'px';s.style.animationDelay=Math.random()*4+'s';stars.appendChild(s)}
var hearts=$('#hearts');
if(!reduce)setInterval(function(){
  if(hearts.children.length>9)return;
  var h=document.createElement('span');h.textContent=['♡','♥','💗'][Math.floor(Math.random()*3)];
  h.style.left=Math.random()*95+'%';h.style.fontSize=(12+Math.random()*16)+'px';
  var d=9+Math.random()*7;h.style.animationDuration=d+'s';hearts.appendChild(h);
  setTimeout(function(){h.remove()},d*1000)},1700);

/* navigation */
var screens=Array.prototype.slice.call(document.querySelectorAll('.screen')),cur=0;
function go(i){
  screens[cur].classList.remove('active');cur=i;
  screens[cur].classList.add('active');window.scrollTo(0,0)}
document.querySelectorAll('.next').forEach(function(b){b.addEventListener('click',function(){go(cur+1)})});

/* 1 typewriter */
var text='Hey Riddhiii, I made something for you...',t=$('#typed'),k=0,start=$('#startBtn');
(function type(){
  if(reduce){t.textContent=text;start.hidden=false;return}
  t.textContent=text.slice(0,++k);
  if(k<text.length)setTimeout(type,70);else start.hidden=false})();
start.addEventListener('click',function(){go(1)});

/* 3 polaroids */
var caps=['Some conversations just hit differently.','Random moments, favourite memories.','Proof that even the smallest things can make someone smile.'];
var rot=['-3deg','2.5deg','-2deg'],wall=$('#wall');
caps.forEach(function(c,i){
  var f=document.createElement('figure');f.className='polaroid';
  f.style.setProperty('--r',rot[i]);f.style.setProperty('--i',i);
  var img=new Image();img.alt='Chat memory '+(i+1);img.src='images/chat'+(i+1)+'.png';img.loading='lazy';
  img.onerror=function(){var p=document.createElement('div');p.className='ph';
    p.innerHTML='<b>♡</b><span>our chat goes here</span>';img.replaceWith(p)};
  var cap=document.createElement('figcaption');cap.textContent=c;
  f.appendChild(img);f.appendChild(cap);wall.appendChild(f)});

/* 4 gifts */
var msgs=["There's something about the way you are. You don't even have to try to be special, you just are.",
"Your smile has this unfair ability to make an ordinary day feel a little better.",
"Even your smallest habits are somehow adorable. Haan, even the ones you probably don't realise.",
"Sometimes you don't even realise how much happiness your presence brings.",
"Not because of something you do, not because of something you say. Just because you're you, Riddhiii."];
var colors=['#f7b6cc','#d9ccf2','#ffd9c7','#c9e7f0','#f9c9e3'],box=$('#gifts'),modal=$('#modal'),openBtn=null,seen={};
msgs.forEach(function(m,i){
  var g=document.createElement('button');g.className='gift';g.style.setProperty('--c',colors[i]);
  g.setAttribute('aria-label','Open gift '+(i+1));
  g.innerHTML='<span class="body"></span><span class="lid"></span>';
  g.addEventListener('click',function(){
    if(openBtn)return;openBtn=g;g.classList.add('open');
    setTimeout(function(){show(i)},reduce?0:600)});
  box.appendChild(g)});
function show(i){
  $('#giftMsg').textContent=msgs[i];modal.hidden=false;sparkle();
  seen[i]=1;$('#count').textContent=Object.keys(seen).length+' of 5 opened';
  $('#closeGift').focus()}
function sparkle(){
  var sp=$('#spark');sp.innerHTML='';
  for(var q=0;q<14;q++){var e=document.createElement('i');e.textContent=['✨','💗','⭐','🌸'][q%4];
    var a=q/14*Math.PI*2;e.style.setProperty('--x',Math.cos(a)*(70+Math.random()*50)+'px');
    e.style.setProperty('--y',Math.sin(a)*(60+Math.random()*40)+'px');sp.appendChild(e)}}
function closeGift(){
  modal.hidden=true;
  if(openBtn){openBtn.classList.remove('open');openBtn.classList.add('done');openBtn=null}}
$('#closeGift').addEventListener('click',closeGift);
modal.addEventListener('click',function(e){if(e.target===modal)closeGift()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!modal.hidden)closeGift()});

/* 5 love */
var answers=["Wrong answer, try again! 😭","Itna saara? I'm impressed.","I knew it. Obviously. 😌","Hmm, thoda aur socho... 👀","Correct! Full marks, madam. 💯","Itna? Sach mein? 🥹"],
    last=-1,lb=$('#loveBtn'),lr=$('#loveReply');
lb.addEventListener('click',function(){
  var r;do{r=Math.floor(Math.random()*answers.length)}while(r===last);last=r;
  lr.textContent=answers[r];lr.classList.remove('show');void lr.offsetWidth;lr.classList.add('show');
  lb.textContent='Ask again';});

/* 6 miss */
$('#missBtn').addEventListener('click',function(){
  var r=$('#missReply');r.textContent='Toh phir jaldi se message karo, waiting for you! 💗';
  r.classList.remove('show');void r.offsetWidth;r.classList.add('show')});

/* 7 replay */
$('#replay').addEventListener('click',function(){
  document.querySelectorAll('.final .fade').forEach(function(e){e.style.animation='none';e.style.opacity=0});
  go(0);setTimeout(function(){document.querySelectorAll('.final .fade').forEach(function(e){e.style.animation='';e.style.opacity=''})},50)});
})();
