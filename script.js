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

const albumImages = Array.from({ length: 33 }, (_, index) => {
  const photoNumber = String(index + 1).padStart(2, "0");
  return {
    src: `Images/Capstone%20Defence/capstone-defence-day-${photoNumber}.png`,
    alt: `Capstone Defence Day photo ${index + 1}`
  };
});

const albumCover = document.querySelector(".album-cover");
const albumViewer = document.querySelector("#album-viewer");
const albumImage = document.querySelector(".viewer-image");
const albumCount = document.querySelector(".viewer-count");
const albumDots = document.querySelector(".viewer-dots");
let activeAlbumPhoto = 0;

const albumDotButtons = albumImages.map((_, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", `Show photograph ${index + 1}`);
  button.addEventListener("click", () => showAlbumPhoto(index));
  albumDots.appendChild(button);
  return button;
});

function showAlbumPhoto(index) {
  activeAlbumPhoto = (index + albumImages.length) % albumImages.length;
  albumImage.src = albumImages[activeAlbumPhoto].src;
  albumImage.alt = albumImages[activeAlbumPhoto].alt;
  albumCount.textContent = `${String(activeAlbumPhoto + 1).padStart(2, "0")} / ${albumImages.length}`;

  albumDotButtons.forEach((button, dotIndex) => {
    const isActive = dotIndex === activeAlbumPhoto;
    button.classList.toggle("is-active", isActive);
    if (isActive) {
      button.setAttribute("aria-current", "true");
    } else {
      button.removeAttribute("aria-current");
    }
  });
}

albumCover.addEventListener("click", () => {
  showAlbumPhoto(0);
  albumViewer.showModal();
});

document.querySelector(".viewer-close").addEventListener("click", () => {
  albumViewer.close();
});

document.querySelector(".viewer-previous").addEventListener("click", () => {
  showAlbumPhoto(activeAlbumPhoto - 1);
});

document.querySelector(".viewer-next").addEventListener("click", () => {
  showAlbumPhoto(activeAlbumPhoto + 1);
});

albumViewer.addEventListener("click", (event) => {
  if (event.target === albumViewer) {
    albumViewer.close();
  }
});

albumViewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showAlbumPhoto(activeAlbumPhoto - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    showAlbumPhoto(activeAlbumPhoto + 1);
  } else if (event.key === "Escape") {
    event.preventDefault();
    albumViewer.close();
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
startSlideshow();
