const slides = document.querySelectorAll(".slide");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");

slides.forEach( function (slide, index) {
  slide.style.left = `${index * 100}%`;
});

let counter = 0;

prevBtn.classList.add("hidden");

nextBtn.addEventListener("click", function () {
  counter++;
  carousel();
});

prevBtn.addEventListener("click", function () {
  counter--;
  carousel();
});

function carousel() {
  if (counter < slides.length - 1) {
    nextBtn.classList.remove("hidden");
  } else {
    nextBtn.classList.add("hidden");
  }

  if (counter > 0) {
    prevBtn.classList.remove("hidden");
  } else {
    prevBtn.classList.add("hidden");
  }

  slides.forEach( function (slide) {
    slide.style.transform = `translateX(-${counter * 100}%)`;
  });
}
