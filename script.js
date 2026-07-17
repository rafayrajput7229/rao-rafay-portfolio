/* ==========================================
   PROJECT NOVA
   RAO RAFAY
==========================================*/

//=========================
// EMAILJS
//=========================

// APNI PUBLIC KEY YAHAN DALNI HAI
emailjs.init("bZQv8ZVp_syIujYUY");

//=========================
// CONTACT FORM
//=========================

const form = document.getElementById("contact-form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

const btn=this.querySelector("button");

btn.innerHTML="Sending...";

emailjs.send("service_x48845c","template_f38ftyz",{

name:document.getElementById("name").value,

email:document.getElementById("email").value,

subject:document.getElementById("subject").value,

message:document.getElementById("message").value

})

.then(()=>{

alert("✅ Message Sent Successfully!");

form.reset();

btn.innerHTML="SEND MESSAGE 🚀";

})

.catch((err)=>{

console.log(err);

alert("❌ Failed to Send Message");

btn.innerHTML="SEND MESSAGE 🚀";

});

});

}

//=========================
// SMOOTH SCROLL
//=========================

document.querySelectorAll('a[href^="#"]').forEach(link=>{

link.onclick=function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

};

});

//=========================
// HEADER EFFECT
//=========================

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>60){

header.style.background="rgba(0,0,0,.85)";

}else{

header.style.background="rgba(0,0,0,.35)";

}

});

//=========================
// REVEAL ANIMATION
//=========================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll("section").forEach(sec=>{

observer.observe(sec);

});

//=========================
// LOADER
//=========================

window.onload=function(){

const loader=document.getElementById("loader");

if(loader){

loader.style.opacity="0";

setTimeout(()=>{

loader.style.display="none";

},600);

}

};
//=========================
// TYPING EFFECT
//=========================

const typingText = document.querySelector(".typing");

if (typingText) {

const words = [

"AI AUTOMATION ENGINEER",

"N8N DEVELOPER",

"WHATSAPP BOT DEVELOPER",

"SOFTWARE DEVELOPER",

"AI AGENT BUILDER"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){

const currentWord = words[wordIndex];

if(!deleting){

typingText.textContent = currentWord.substring(0,charIndex++);

if(charIndex > currentWord.length){

deleting = true;

setTimeout(typeEffect,1500);

return;

}

}else{

typingText.textContent = currentWord.substring(0,charIndex--);

if(charIndex < 0){

deleting = false;

wordIndex++;

if(wordIndex >= words.length){

wordIndex = 0;

}

}

}

setTimeout(typeEffect,deleting ? 60 : 120);

}

typeEffect();

}

//=========================
// COUNTER
//=========================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter=>{

const updateCounter=()=>{

const target=+counter.getAttribute("data-target");

const count=+counter.innerText;

const increment=target/100;

if(count<target){

counter.innerText=Math.ceil(count+increment);

setTimeout(updateCounter,20);

}else{

counter.innerText=target;

}

};

updateCounter();

});

//=========================
// ACTIVE MENU
//=========================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});
//=========================
// FLOATING GLOW EFFECT
//=========================

const glow = document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "300px";
glow.style.height = "300px";
glow.style.borderRadius = "50%";
glow.style.pointerEvents = "none";
glow.style.background = "radial-gradient(circle, rgba(0,229,255,.18), transparent 70%)";
glow.style.transform = "translate(-50%, -50%)";
glow.style.zIndex = "0";
glow.style.transition = "left .08s linear, top .08s linear";

document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});

//=========================
// SCROLL TO TOP
//=========================

const topBtn = document.getElementById("topBtn");

if(topBtn){

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.opacity="1";
topBtn.style.visibility="visible";

}else{

topBtn.style.opacity="0";
topBtn.style.visibility="hidden";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

}

//=========================
// PROJECT CARD HOVER
//=========================

document.querySelectorAll(".project-card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-15px) scale(1.03)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0) scale(1)";

});

});

//=========================
// BUTTON RIPPLE EFFECT
//=========================

document.querySelectorAll("button").forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

const x=e.offsetX;

const y=e.offsetY;

ripple.style.left=x+"px";

ripple.style.top=y+"px";

ripple.className="ripple";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});
//=========================
// SCROLL PROGRESS BAR
//=========================

const progressBar = document.createElement("div");

progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.width = "0%";
progressBar.style.height = "4px";
progressBar.style.background = "#00E5FF";
progressBar.style.zIndex = "99999";
progressBar.style.boxShadow = "0 0 15px #00E5FF";

document.body.appendChild(progressBar);

window.addEventListener("scroll",()=>{

const totalHeight =
document.documentElement.scrollHeight -
window.innerHeight;

const progress =
(window.pageYOffset / totalHeight) * 100;

progressBar.style.width = progress + "%";

});

//=========================
// PARALLAX HERO
//=========================

const hero = document.querySelector(".hero");

window.addEventListener("mousemove",(e)=>{

if(hero){

const x = (window.innerWidth/2-e.pageX)/40;
const y = (window.innerHeight/2-e.pageY)/40;

hero.style.transform =
`translate(${x}px,${y}px)`;

}

});

//=========================
// RANDOM FLOAT ANIMATION
//=========================

document.querySelectorAll(".hero-card,.company-card").forEach(card=>{

setInterval(()=>{

const randomY=Math.random()*8-4;

card.style.transform=`translateY(${randomY}px)`;

},1800);

});

//=========================
// PAGE READY
//=========================

console.log("================================");

console.log("PROJECT NOVA LOADED");

console.log("Developer : Rao Rafay");

console.log("AI Automation Engineer");

console.log("Rapid Machines & IT Solutions");

console.log("================================");