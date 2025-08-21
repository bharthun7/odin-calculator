let operator = null;
let op1 = null;
let op2 = null;
let btns = document.querySelector(".buttons");
let clear = document.querySelector(".display button");
let display = document.querySelector(".display p");
function operate() {
  switch (operator) {
    case "+":
      return +op1 + +op2;
    case "-":
      return +op1 - +op2;
    case "X":
      return +op1 * +op2;
    case "÷":
      return Math.round((+op1 / +op2) * 100) / 100;
  }
}
btns.addEventListener("click", (e) => {
  switch (e.target.className) {
    case "number":
      display.textContent = display.textContent + e.target.textContent;
      if (operator) {
        op2 = op2 ? op2 + e.target.textContent : e.target.textContent;
      } else {
        op1 = op1 ? op1 + e.target.textContent : e.target.textContent;
      }
      break;
  }
});
clear.addEventListener("click", () => {
  display.textContent = "";
  op1 = null;
  op2 = null;
  operator = null;
});
