const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const sum = document.getElementById("sum");
const sub = document.getElementById("sub");
const divi = document.getElementById("divi");
const mult = document.getElementById("mult");
const result = document.getElementById("result");

sum.addEventListener("click", () => {
    if (num1.value && num2.value) {
        const resultObt = Number(num1.value) + Number(num2.value);
        result.innerText = resultObt;
    } else {
        result.innerText = "Enter both numbers"
    }
});
sub.addEventListener("click", () => {
    if (num1.value && num2.value) {
        const resultObt = Number(num1.value) - Number(num2.value);
        result.innerText = resultObt;
    } else {
        result.innerText = "Enter both numbers"
    }
});
mult.addEventListener("click", () => {
    if (num1.value && num2.value) {
        const resultObt = Number(num1.value) * Number(num2.value);
        result.innerText = resultObt;
    } else {
        result.innerText = "Enter both numbers"
    }
});
divi.addEventListener("click", () => {
    if (num1.value && num2.value) {
        const resultObt = Number(num1.value) / Number(num2.value);
        result.innerText = resultObt;
    } else {
        result.innerText = "Enter both numbers"
    }
}); 