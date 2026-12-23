const questions = document.querySelectorAll(".question");

questions.forEach( function (question) {
    const btn = question.querySelector(".question-btn");
    const text = question.querySelector(".question-text");
    const plusIcon = question.querySelector(".plus-icon");
    const minusIcon = question.querySelector(".minus-icon");

    btn.addEventListener("click", function () {
    
        questions.forEach( function (item) {
            if (item !== question) {
                item.querySelector(".question-text").classList.add("hidden");
                item.querySelector(".plus-icon").classList.remove("hidden");
                item.querySelector(".minus-icon").classList.add("hidden");
            }
        });

   
        text.classList.toggle("hidden");
        plusIcon.classList.toggle("hidden");
        minusIcon.classList.toggle("hidden");
    });
});
