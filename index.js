const display = document.getElementById("display");

let expression = "";
let currValue = "";
let prevValue = "";
let operator = null;

function updDisplay(value){
    display.value = value || "0";
}

function addDisplay(input){
    if(input === "." && currValue.includes(".")) return;
    currValue += input;
    expression += input;
    updDisplay(expression);
}

function clearDisplay(){
    currValue = "";
    prevValue = "";
    operator = null;
    expression = "";
    updDisplay("0");
}

function setOperator(op){
    if(currValue === "" && prevValue !== ""){
        operator = op;
        expression = expression.slice(0, -1) + op;
        updDisplay(expression);
        return;
    }
    if(prevValue && currValue && operator){
        prevValue = operate(prevValue, currValue, operator);
        currValue = "";
    } else{
        prevValue = currValue;
        currValue = "";
    }
    operator = op;
    expression += op;
    updDisplay(expression);
}

function flipSign(){
    if(currValue){
        currValue = (parseFloat(currValue) * -1).toString();
        updDisplay(currValue);
    } else if(prevValue && !currValue){
        prevValue = (parseFloat(prevValue) * -1).toString();
        updDisplay(prevValue);
    }
}

function calculate(){
    if(prevValue && currValue && operator){
        prevValue = operate(prevValue, currValue, operator);
        currValue = "";
        operator = null;
        expression = prevValue;
        updDisplay(expression);
    }
}

function operate(a, b, operator){
    a = parseFloat(a);
    b = parseFloat(b);
    switch(operator){
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return a / b;
        case "%": return (a / 100) * b;
        default: return b;
    }
}