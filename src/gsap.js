import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin"

gsap.registerPlugin(MorphSVGPlugin)
gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(SplitText)

export function gsapAnimations() {
    /*  */
    document.querySelector("#btn-ambiance").addEventListener("change", () => {
        if ( document.querySelector("#btn-ambiance").checked) {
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
        gsap.from("#lave", { y: "70vh" })

     /* TIMELINE lave */

        gsap.timeline()
            .to("#lave", { y: "30vh", ease: "power2.out", duration: 1.6, })
            .from(splitLavacash.chars, {opacity:0, y: "80vh",ease: "power4.out",duration: 2.1,stagger: 0.2}, "-=1.2")
            .to("#lave", {})
    }
        /* Animation du formulaire contact  */
    if (document.querySelector("#mon_formulaire")) {
         gsap.from("#mon_formulaire", {
            opacity: 0,
            y: 30,
            duration: 1.5
         }) 
      
    }
     


}