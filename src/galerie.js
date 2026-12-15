import PhotoSwipeLightbox from "photoswipe/lightbox"
import PhotoSwipe from "photoswipe"
import "photoswipe/style.css"

if (document.querySelector("#galerie")) {
  const lightbox = new PhotoSwipeLightbox({
    gallery: "#galerie",     
    children: "a",  
    wheelToZoom: true,         
    pswpModule: PhotoSwipe,  
      padding: { top: 20, bottom: 20, left: 20, right: 20}
  })

  lightbox.init()
}