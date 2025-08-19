let operator = null;
let btns = document.querySelector(".buttons");
let display = document.querySelector(".display p");
function operate(op1, operator, op2) {
  switch (operator) {
    case "+":
      return op1 + op2;
    case "-":
      return op1 - op2;
    case "X":
      return op1 * op2;
    case "÷":
      return Math.round((op1 / op2) * 100) / 100;
  }
}
btns.addEventListener("click", (e) => {
  if (e.target.className === "number") {
    display.textContent=display.textContent+e.target.textContent;
  }
});
