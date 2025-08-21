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
    case "×":
      return +op1 * +op2;
    case "÷":
      return Math.round((+op1 / +op2) * 100) / 100;
  }
}
btns.addEventListener("click", (e) => {
  display.textContent = display.textContent + e.target.textContent;
  switch (e.target.className) {
    case "number":
      if (operator) {
        op2 = op2 ? op2 + e.target.textContent : e.target.textContent;
      } else {
        op1 = op1 ? op1 + e.target.textContent : e.target.textContent;
      }
      break;
    case "operator":
      if (operator) {
        op1 = operate();
        operator = e.target.textContent;
        op2 = undefined;
        display.textContent = op1 + operator;
      } else {
        operator = e.target.textContent;
      }
  }
});
clear.addEventListener("click", () => {
  display.textContent = "";
  op1 = undefined;
  op2 = undefined;
  operator = undefined;
});
