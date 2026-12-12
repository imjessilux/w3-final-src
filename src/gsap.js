import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(SplitText)

export function gsapAnimations() {

    const splitLavacash = SplitText.create(".titre-jeu", { type: "chars" })

    gsap


    if (document.querySelector("#lave")) {
        gsap.from("#lave", { y: "100vh" })
        gsap.from(".titre-jeu", { y: "80vh" })

        gsap.timeline()
            .to("#lave", { y: "47vh", ease: "power2.out", duration: 1.6, })
            .from(splitLavacash.chars, {y: "80vh",ease: "power4.out",duration: 2.1,stagger: 0.2}, "-=1.2")
            .to("#lave", {})
    }


}