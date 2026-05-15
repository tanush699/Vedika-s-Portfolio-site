// script.js

// LOADER
window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");

  setTimeout(() => {
    loader.classList.add("hidden");
  }, 1800);
});

// REVEAL ANIMATION
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {

  reveals.forEach((section) => {

    const windowHeight = window.innerHeight;
    const revealTop = section.getBoundingClientRect().top;
    const revealPoint = 100;

    if(revealTop < windowHeight - revealPoint){
      section.classList.add("active");
    }

  });

});

// LIGHTBOX
const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");

galleryImages.forEach((img) => {

  img.addEventListener("click", () => {

    lightbox.style.display = "flex";
    lightboxImg.src = img.src;

  });

});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {

  if(e.target !== lightboxImg){
    lightbox.style.display = "none";
  }

});