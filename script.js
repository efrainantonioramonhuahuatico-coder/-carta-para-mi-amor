//==================================
// CONFIGURACIÓN
//==================================

const PIN = "0711";

let code = "";

//==================================
// ELEMENTOS
//==================================

const login = document.getElementById("login");
const explosion = document.getElementById("explosion");
const envelope = document.getElementById("envelope");

const letter = document.getElementById("letter");
const memories = document.getElementById("memories");
const gallery = document.getElementById("gallery");
const map = document.getElementById("map");
const quote = document.getElementById("quote");
const end = document.getElementById("end");

const display = document.getElementById("display");

const lock = document.getElementById("lock");

const buttons = document.querySelectorAll(".pad button");

const flap = document.querySelector(".flap");

//==================================
// SONIDOS
//==================================

const click = {play(){}};

const unlock = {play(){}};

const bgMusic = document.getElementById("bgMusic");

bgMusic.loop = true;

//==================================
// BOTONES
//==================================

buttons.forEach(btn=>{

btn.onclick=()=>{

const value=btn.innerText;

if(value==="⌫"){

removeNumber();

return;

}

if(value==="❤"){

verify();

return;

}

addNumber(value);

};

});

//==================================
// AGREGAR NUMERO
//==================================

function addNumber(number){

if(code.length>=4)return;

code+=number;

display.value="•".repeat(code.length);

click.currentTime=0;

click.play();

display.animate([

{transform:"scale(1)"},

{transform:"scale(1.08)"},

{transform:"scale(1)"}

],{

duration:150

});

}

//==================================
// BORRAR
//==================================

function removeNumber(){

code=code.slice(0,-1);

display.value="•".repeat(code.length);

}

//==================================
// VERIFICAR
//==================================

function verify(){

if(code===PIN){

correct();

}else{

wrong();

}

}

//==================================
// ERROR
//==================================

function wrong(){

navigator.vibrate?.(300);

display.value="";

code="";

lock.animate([

{transform:"rotate(-10deg)"},

{transform:"rotate(10deg)"},

{transform:"rotate(-10deg)"},

{transform:"rotate(0)"}

],{

duration:450

});

}

//==================================
// CORRECTO
//==================================

function correct(){

unlock.play();

lock.innerHTML="🔓";

lock.style.filter="drop-shadow(0 0 20px gold)";

setTimeout(()=>{

login.style.display="none";

explosion.style.display="flex";

createExplosion();

},600);

setTimeout(()=>{

explosion.style.display="none";

showEnvelope();

},2400);

}

//==================================
// MOSTRAR SOBRE
//==================================

function showEnvelope(){

envelope.style.display="flex";

setTimeout(()=>{

flap.style.transform="rotateX(180deg)";

},1000);

setTimeout(()=>{

showLetter();

},2800);

}

//==================================
// MOSTRAR CONTENIDO
//==================================

function showLetter(){

envelope.style.display="none";

letter.style.display="block";

memories.style.display="block";

gallery.style.display="block";

map.style.display="block";

quote.style.display="block";

end.style.display="block";

bgMusic.play();

window.scrollTo({

top:0,

behavior:"smooth"

});

}
//==================================
// EXPLOSIÓN
//==================================

function createExplosion(){

createHearts(180);

createPetals(90);

createSparkles(140);

createButterflies(12);

}

//==================================
// CORAZONES
//==================================

function createHearts(total){

for(let i=0;i<total;i++){

const heart=document.createElement("div");

heart.innerHTML=Math.random()>0.5?"💖":"💙";

heart.style.position="fixed";

heart.style.left="50%";

heart.style.top="50%";

heart.style.fontSize=(18+Math.random()*35)+"px";

heart.style.pointerEvents="none";

heart.style.zIndex="99999";

document.body.appendChild(heart);

const x=(Math.random()-0.5)*window.innerWidth*1.8;

const y=(Math.random()-0.5)*window.innerHeight*1.8;

heart.animate([

{

transform:"translate(-50%,-50%) scale(.2)",

opacity:1

},

{

transform:`translate(${x}px,${y}px)
rotate(${Math.random()*720}deg)
scale(1.8)`,

opacity:0

}

],{

duration:2200+Math.random()*1500,

easing:"ease-out"

});

setTimeout(()=>heart.remove(),4000);

}

}

//==================================
// PETALOS
//==================================

function createPetals(total){

for(let i=0;i<total;i++){

const petal=document.createElement("div");

petal.innerHTML="🌸";

petal.style.position="fixed";

petal.style.left=Math.random()*100+"vw";

petal.style.top="-40px";

petal.style.fontSize=(16+Math.random()*18)+"px";

petal.style.pointerEvents="none";

petal.style.zIndex="9999";

document.body.appendChild(petal);

const duration=5000+Math.random()*5000;

petal.animate([

{

transform:"translateY(0) rotate(0deg)",

opacity:1

},

{

transform:`translate(${Math.random()*300-150}px,
${window.innerHeight+150}px)
rotate(${720*Math.random()}deg)`,

opacity:0

}

],{

duration,

easing:"linear"

});

setTimeout(()=>petal.remove(),duration);

}

}

//==================================
// DESTELLOS
//==================================

function createSparkles(total){

for(let i=0;i<total;i++){

const sparkle=document.createElement("div");

sparkle.innerHTML="✨";

sparkle.style.position="fixed";

sparkle.style.left=Math.random()*100+"vw";

sparkle.style.top=Math.random()*100+"vh";

sparkle.style.fontSize=(12+Math.random()*18)+"px";

sparkle.style.pointerEvents="none";

sparkle.style.opacity="0";

document.body.appendChild(sparkle);

sparkle.animate([

{

opacity:0,

transform:"scale(.3)"

},

{

opacity:1,

transform:"scale(1.5)"

},

{

opacity:0,

transform:"scale(.2)"

}

],{

duration:1800

});

setTimeout(()=>sparkle.remove(),1800);

}

}

//==================================
// MARIPOSAS
//==================================

function createButterflies(total){

for(let i=0;i<total;i++){

const b=document.createElement("div");

b.innerHTML="🦋";

b.style.position="fixed";

b.style.left="50vw";

b.style.top="55vh";

b.style.fontSize="30px";

b.style.pointerEvents="none";

b.style.zIndex="99999";

document.body.appendChild(b);

const x=(Math.random()-0.5)*900;

const y=(Math.random()-0.5)*500;

b.animate([

{

transform:"translate(0,0) scale(.3)",

opacity:0

},

{

transform:`translate(${x}px,${y}px)
rotate(${Math.random()*360}deg)
scale(1.6)`,

opacity:1

},

{

opacity:0

}

],{

duration:4500,

easing:"ease-out"

});

setTimeout(()=>b.remove(),4500);

}

}
//==================================
// LLUVIA INFINITA DE CORAZONES
//==================================

function rainHeart(){

const heart=document.createElement("div");

const hearts=["💖","💕","💙","🤍","💜"];

heart.innerHTML=hearts[Math.floor(Math.random()*hearts.length)];

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="-40px";

heart.style.fontSize=(18+Math.random()*22)+"px";

heart.style.pointerEvents="none";

heart.style.zIndex="999";

document.body.appendChild(heart);

const x=(Math.random()*200)-100;

const duration=7000+Math.random()*4000;

heart.animate([

{
transform:"translateY(0)",
opacity:0
},

{
opacity:1
},

{
transform:`translate(${x}px,${window.innerHeight+100}px) rotate(${360*Math.random()}deg)`,
opacity:0
}

],{

duration:duration,

easing:"linear"

});

setTimeout(()=>{

heart.remove();

},duration);

}

setInterval(rainHeart,600);


//==================================
// ESTRELLAS FUGACES
//==================================

function shootingStar(){

const star=document.createElement("div");

star.innerHTML="⭐";

star.style.position="fixed";

star.style.left=Math.random()*80+"vw";

star.style.top=Math.random()*30+"vh";

star.style.fontSize="18px";

star.style.pointerEvents="none";

star.style.zIndex="999";

document.body.appendChild(star);

star.animate([

{

transform:"translate(0,0)",

opacity:1

},

{

transform:"translate(350px,250px)",

opacity:0

}

],{

duration:1500,

easing:"ease-out"

});

setTimeout(()=>{

star.remove();

},1500);

}

setInterval(shootingStar,5000);


//==================================
// BOTÓN REINICIAR
//==================================

const restart=document.getElementById("restart");

if(restart){

restart.onclick=()=>{

location.reload();

};

}


//==================================
// EFECTO EN LAS FOTOS
//==================================

document.querySelectorAll(".photos img").forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.animate([

{

transform:"scale(1)"

},

{

transform:"scale(1.08)"

}

],{

duration:300,

fill:"forwards"

});

});

img.addEventListener("mouseleave",()=>{

img.animate([

{

transform:"scale(1.08)"

},

{

transform:"scale(1)"

}

],{

duration:300,

fill:"forwards"

});

});

});


//==================================
// TARJETAS
//==================================

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.animate([

{

transform:"translateY(0)"

},

{

transform:"translateY(-10px)"

}

],{

duration:250,

fill:"forwards"

});

});

card.addEventListener("mouseleave",()=>{

card.animate([

{

transform:"translateY(-10px)"

},

{

transform:"translateY(0)"

}

],{

duration:250,

fill:"forwards"

});

});

});


//==================================
// MODAL DE TARJETAS
//==================================

const modalOverlay = document.getElementById("modalOverlay");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll(".card[data-modal]").forEach(card=>{

card.style.cursor="pointer";

card.addEventListener("click",()=>{

const id = card.dataset.modal;

const tpl = document.getElementById("modal-"+id);

if(!tpl) return;

modalBody.innerHTML = "";

modalBody.appendChild(tpl.content.cloneNode(true));

modalOverlay.classList.add("open");

});

});

function closeModal(){

modalOverlay.classList.remove("open");

}

modalClose.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", (e)=>{

if(e.target === modalOverlay) closeModal();

});

document.addEventListener("keydown", (e)=>{

if(e.key === "Escape") closeModal();

});


//==================================
// APARICIÓN SUAVE
//==================================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{

opacity:0,

transform:"translateY(50px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:900,

fill:"forwards"

});

}

});

});

document.querySelectorAll("section").forEach(section=>{

observer.observe(section);

})
