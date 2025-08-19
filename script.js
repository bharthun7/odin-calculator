let operator=null;
function operate(op1, operator, op2){
    switch(operator){
        case "+":
            return op1+op2;
        case "-":
            return op1-op2;
        case "X":
            return op1*op2;
        case "÷":
            return Math.round(op1/op2*100)/100;
    }
}
