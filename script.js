const slides=['images/panda1.jpg','images/panda2.jpg','images/panda3.jpg','images/panda4.jpg'];let cur=0;
function go(a,b){document.getElementById(a).classList.remove('active');setTimeout(()=>{document.getElementById(b).classList.add('active');scrollTo({top:0,behavior:'smooth'})},180)}
function openBirthday(){hearts(18);confetti();go('welcome','birthday')}
function showWishes(){hearts(15);go('birthday','wishes')}
function showLetter(){hearts(22);go('wishes','letter')}
function restart(){go('letter','welcome');hearts(10)}
function showSlide(i){cur=i;let im=document.getElementById('slide');im.style.opacity=0;setTimeout(()=>{im.src=slides[i];im.style.opacity=1},150);document.querySelectorAll('.dots i').forEach((x,n)=>x.classList.toggle('active',n===i))}
setInterval(()=>showSlide((cur+1)%4),3500);
function hearts(n){let box=document.getElementById('hearts'),a=['💗','💕','💖','♡','✨','🐼'];for(let i=0;i<n;i++){let x=document.createElement('div');x.className='heart';x.textContent=a[Math.floor(Math.random()*a.length)];x.style.left=Math.random()*100+'%';x.style.fontSize=15+Math.random()*20+'px';x.style.animationDuration=4+Math.random()*5+'s';box.appendChild(x);setTimeout(()=>x.remove(),10000)}}
function confetti(){let box=document.getElementById('confetti'),a=['🎉','✨','💗','💕','🎀','⭐'];for(let i=0;i<38;i++){let x=document.createElement('div');x.className='conf';x.textContent=a[Math.floor(Math.random()*a.length)];x.style.left=Math.random()*100+'%';x.style.animationDuration=3+Math.random()*4+'s';x.style.animationDelay=Math.random()*1.5+'s';box.appendChild(x);setTimeout(()=>x.remove(),8500)}}
window.onload=()=>setTimeout(()=>hearts(10),400);setInterval(()=>hearts(1),2600);