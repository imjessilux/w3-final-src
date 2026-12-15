import "./style.css"
import "./contact.js"

import "./galerie.js"

import { gsapAnimations } from "./gsap.js"

gsapAnimations()

/* LOCALDATA THEME--------------- */
const interrupteur = document.querySelector("#theme")
if (localStorage.getItem('theme') === 'caramelatte') {
  interrupteur.checked = true
}
interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem('theme', 'caramelatte')
  } else {
    localStorage.setItem('theme', 'coffee')
  }
})

/* BOUTON AMBIANCE --------- */
/* const ambiance = document.querySelector("#ambiance") */
const btnAmbiance = document.querySelector("#btn-ambiance")
ambiance.volume = 0.4;

btnAmbiance.addEventListener("change", () => {
  let etaAmbiance = ambiance.paused;
  if (etaAmbiance == true ) {
 ambiance.play();
  } else {
    ambiance.pause();
  }
})
