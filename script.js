const countEl = document.getElementById("count");
const incBtn = document.querySelector(".inc");
const decBtn = document.querySelector(".dec");

let count = 0;

function updateDisplay() {
    countEl.innerText = count;
}

incBtn.addEventListener("click", function() {
    count++;
    updateDisplay();
});

decBtn.addEventListener("click", function() {
    count--;
    updateDisplay();
});