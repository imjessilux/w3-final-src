import "./style.css"
import { gsapAnimations } from "./gsap.js"


gsapAnimations()

/* LOCALDATA THEME--------------- */
const interrupteur = document.querySelector("#theme")
if (localStorage.getItem('theme') === 'autumn') {
  interrupteur.checked = true
}
// Au changement, on sauvegarde
interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem('theme', 'autumn')
  } else {
    localStorage.setItem('theme', 'coffee')
  }
})

/* BOUTON AMBIANCE --------- */
/* const ambiance = document.querySelector("#ambiance") */
const btnAmbiance = document.querySelector("#btn-ambiance")
ambiance.volume = 0.2;



btnAmbiance.addEventListener("change", () => {
  let etaAmbiance = ambiance.paused;
  if (etaAmbiance == true ) {
 ambiance.play();
  } else {
    ambiance.pause();
  }
})
