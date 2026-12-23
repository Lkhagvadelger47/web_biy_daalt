const switchBtn = document.getElementById("switch-btn");
const switchSlider = document.getElementById("switch-slider");
const video = document.getElementById("bg-video");
const preloader = document.getElementById("preloader");

window.addEventListener("load", function () {
    preloader.classList.add("opacity-0", "pointer-events-none");
});

switchBtn.addEventListener("click", function () {
  
    if (!switchSlider.classList.contains("translate-x-full")) {
        switchSlider.classList.add("translate-x-full");
        video.pause();
    } else {
        switchSlider.classList.remove("translate-x-full");
        video.play();
    }
});

