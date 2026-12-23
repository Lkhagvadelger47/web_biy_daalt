let count = 0;

const value = document.getElementById("value");
const decreaseBtn = document.getElementById("decrease-btn");
const resetBtn = document.getElementById("reset-btn");
const increaseBtn = document.getElementById("increase-btn");

function updateDisplay() {
    value.textContent = count;

    value.classList.remove("text-green-600", "text-red-600", "text-slate-900");

    if (count > 0) {
        value.classList.add("text-green-600");
    } else if (count < 0) {
        value.classList.add("text-red-600");  
    } else {
        value.classList.add("text-slate-900"); 
    }
}

decreaseBtn.addEventListener("click", function () {
    count--;
    updateDisplay();
});

resetBtn.addEventListener("click", function () {
    count = 0;
    updateDisplay();
});

increaseBtn.addEventListener("click", function () {
    count++;
    updateDisplay();
});