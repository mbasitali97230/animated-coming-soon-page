// TYPING EFFECT
const texts = [
  "We are working on something awesome ✨",
  "Launching very soon 🚀",
  "Get ready for the experience 😎"
];

let index = 0;
let charIndex = 0;
const typingEl = document.getElementById("typing");

function typeText(){
  if(charIndex < texts[index].length){
    typingEl.textContent += texts[index].charAt(charIndex);
    charIndex++;
    setTimeout(typeText, 80);
  }else{
    setTimeout(eraseText, 1500);
  }
}

function eraseText(){
  if(charIndex > 0){
    typingEl.textContent = texts[index].substring(0,charIndex-1);
    charIndex--;
    setTimeout(eraseText, 50);
  }else{
    index = (index + 1) % texts.length;
    setTimeout(typeText, 500);
  }
}

typeText();

// CREATE PARTICLES
const particleContainer = document.querySelector(".particles");
for(let i=0;i<40;i++){
  const span = document.createElement("span");
  span.style.left = Math.random()*100 + "%";
  span.style.animationDuration = 10 + Math.random()*10 + "s";
  span.style.animationDelay = Math.random()*5 + "s";
  particleContainer.appendChild(span);
}