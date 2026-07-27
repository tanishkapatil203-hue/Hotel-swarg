// Back To Top Button

let mybutton = document.getElementById("topBtn");

window.onscroll = function () {
    if (document.documentElement.scrollTop > 300) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
};

function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
// Scroll Animation

const hiddenElements = document.querySelectorAll(
".about,.menu,.gallery,.features,.reviews,.services,.contact"
);

const observer = new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

hiddenElements.forEach((el)=>{

el.classList.add("hidden");

observer.observe(el);

});
/* ================= HERO IMAGE SLIDER ================= */

const hero = document.querySelector(".hero");

const images = [
    "banner1.jpg",
    "banner2.jpg",
    "banner3.jpg",
    "banner4.jpg",
    "banner5.jpg",
    "banner6.jpg",
    "banner7.jpg",
    "banner8.jpg"
];

let current = 0;

setInterval(function(){

    current++;

    if(current >= images.length){

        current = 0;

    }

    hero.style.backgroundImage = `url('${images[current]}')`;

},4000);
/* ================= GALLERY POPUP ================= */

const galleryImages = document.querySelectorAll(".gallery-container img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");

galleryImages.forEach(img => {

    img.addEventListener("click", () => {

        lightbox.style.display = "flex";
        lightboxImg.src = img.src;

    });

});

closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

});

lightbox.addEventListener("click", (e) => {

    if(e.target === lightbox){

        lightbox.style.display = "none";

    }

});
/* ================= LOADER ================= */

window.addEventListener("load", function(){

    const loader = document.getElementById("loader");

    loader.style.display = "none";

});