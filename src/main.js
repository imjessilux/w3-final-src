import "./style.css"
import { gsapAnimations } from "./gsap.js"
import '@fontsource/bungee';

gsapAnimations()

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