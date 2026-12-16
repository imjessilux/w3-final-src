import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin"
import { MotionPathPlugin } from "gsap/MotionPathPlugin"

gsap.registerPlugin(MotionPathPlugin)
gsap.registerPlugin(MorphSVGPlugin)
gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(SplitText)

/* Animation SVG du bouton de volume */
export function gsapAnimations() {
    /*  */
    document.querySelector("#btn-ambiance").addEventListener("change", () => {
        if (document.querySelector("#btn-ambiance").checked) {
            gsap.to("#mute", { morphSVG: "#volume-on", duration: 0.4 });
        } else {
            gsap.to("#mute", {
                morphSVG: "#mute",
                duration: 0.4
            })
        }

    })

    /* Animation LAVE + Titre  */
    if (document.querySelector("#lave")) {
        const splitLavacash = SplitText.create(".titre-jeu", { type: "chars" })
        gsap.set("#lave", { y: "70vh" })
        /* TIMELINE lave */
        gsap.timeline()
            .to("#lave", { y: "10vh", ease: "power2.out", duration: 1.6, })
            .from(splitLavacash.chars, { opacity: 0, y: "80vh", ease: "power4.out", duration: 2.1, stagger: 0.2 }, "-=1.5")
            .from("#btn-jouer", { opacity: 0, y: -40, duration: 2 }, "-=1.6")
            .to("#lave", { top: "70vh", ease: "power1.out", scrollTrigger: { trigger: ".section-contenu", start: "top 80%", end: "bottom 60%", scrub: 1.5, toggleActions: "reverse none none play", } })
    }
    /* Animation du formulaire contact fade-down */
    if (document.querySelector("#mon_formulaire")) {
        gsap.from("#mon_formulaire", {
            opacity: 0,
            y: 30,
            duration: 1.5
        })

    }

    /* ANimation 3 DIV accueil fade-up */
    if (document.querySelector(".lancement")) {
        gsap.from(".lancement", { y: 50, opacity: 0, duration: 0.5, scrollTrigger: { markers: true, trigger: ".lancement", start: "top 75%", end: "bottom 60%", toggleActions: "play none none reverse", } })
    }

    /* Page de jeu ======================= */
    if (document.querySelector("#galerie")) {

        /* Animation galerie et ses photos */
        gsap.timeline()
            .from("#galerie", { x: -700, ease: "power1.out", duration: 1 })
            .from(".photo-1", { x: -60, opacity: 0, duration: 0.5, }, "-=0.2")
            .from(".photo-2", { x: -70, opacity: 0, duration: 0.5, }, "-=0.2")
            .from(".photo-3", { x: -80, opacity: 0, duration: 0.5, }, "-=0.2")

        gsap.from("#concept-ctrl", {
            y: -50,
            duration: 1,
            opacity: 0,

        })



    }


}