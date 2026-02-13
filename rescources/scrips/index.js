let index = 0;
const slides  = document.getElementById("slides");
const total_slides = slides.children.length;

function showslides() {
    slides.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
    index = (index + 1) % total_slides;
    showslides();
}
function prevSlide() {
    index = (index - 1 + total_slides ) % total_slides;
    showslides();
}

setInterval(nextSlide, 4000);