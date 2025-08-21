let operator = null;
let op1 = null;
let op2 = null;
let btns = document.querySelector(".buttons");
let clear = document.querySelector(".display button");
let display = document.querySelector(".display p");
function operate() {
  if (!op1 || !op2) {
    alert("Operation is invalid!");
    display.textContent = "";
    operator = null;
    return null;
  }
  switch (operator) {
    case "+":
      return +op1 + +op2;
    case "-":
      return +op1 - +op2;
    case "×":
      return Math.round(+op1 * +op2 * 100) / 100;
    case "÷":
      if (op2 == 0) {
        alert("Cannot divide by 0!");
        display.textContent = "";
        operator = null;
        return null;
      }
      return Math.round((+op1 / +op2) * 100) / 100;
  }
}
btns.addEventListener("click", (e) => {
  if (!op1 && !operator) {
    display.textContent = "";
  }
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
        if (op1) {
          operator = e.target.textContent;
          display.textContent = op1 + operator;
        }
        op2 = null;
      } else {
        operator = e.target.textContent;
      }
      break;
    default:
      display.textContent = operate();
      op1 = null;
      op2 = null;
      operator = null;
  }
});
clear.addEventListener("click", () => {
  display.textContent = "";
  op1 = undefined;
  op2 = undefined;
  operator = undefined;
});
