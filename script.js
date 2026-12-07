const slideshowImages = [
  { src: "Images/Priyo1.jpg", alt: "Featured photograph 1" },
  { src: "Images/Priyo2.jpg", alt: "Featured photograph 2" },
  { src: "Images/Priyo3.jpg", alt: "Featured photograph 3" },
  { src: "Images/Priyo4.jpg", alt: "Featured photograph 4" }
];

const slideImage = document.querySelector(".slide-image");
const polaroid = document.querySelector(".polaroid");
const slideDots = [...document.querySelectorAll(".slide-dot")];
let activeSlide = 0;
let slideTimer;

function showSlide(index) {
  activeSlide = index;
  polaroid.classList.add("is-changing");

  window.setTimeout(() => {
    slideImage.src = slideshowImages[index].src;
    slideImage.alt = slideshowImages[index].alt;
    polaroid.classList.remove("is-changing");
  }, 180);

  slideDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === index;
    dot.classList.toggle("is-active", isActive);
    if (isActive) {
      dot.setAttribute("aria-current", "true");
    } else {
      dot.removeAttribute("aria-current");
    }
  });
}

function startSlideshow() {
  window.clearInterval(slideTimer);
  slideTimer = window.setInterval(() => {
    showSlide((activeSlide + 1) % slideshowImages.length);
  }, 4000);
}

slideDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
    startSlideshow();
  });
});

document.querySelector(".slideshow").addEventListener("mouseenter", () => {
  window.clearInterval(slideTimer);
});

document.querySelector(".slideshow").addEventListener("mouseleave", startSlideshow);

document.querySelector("#year").textContent = new Date().getFullYear();
startSlideshow();
