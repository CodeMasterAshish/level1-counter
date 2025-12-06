let count = 0;

const countDisplay = document.getElementById("count");
const decreaseBtn = document.getElementById("decrease");
const increaseBtn = document.getElementById("Increase");
const resetBtn = document.getElementById("reset");

increaseBtn.addEventListener("click", () => {
    count++;
    countDisplay.textContent = count;
});

decreaseBtn.addEventListener("click", () => {
    count--;
    countDisplay.textContent = count;
});

resetBtn.addEventListener("click", () => {
    count = 0;
    countDisplay.textContent = count;
});
