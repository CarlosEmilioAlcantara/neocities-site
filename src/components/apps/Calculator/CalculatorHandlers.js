let screen;
let firstNumber = "";
let secondNumber = "";
let operator = null;
let result = "";

const selectScreen = (component) => {
  screen = component
    .shadowRoot
    .querySelector("#screen");
};

const calculate = () => {
  if (!firstNumber || !secondNumber || !operator) return;

  switch (operator) {
    case "%":
      result = Number(firstNumber) % Number(secondNumber);
      break;
    case "/":
      result = Number(firstNumber) / Number(secondNumber);
      break;
    case "*":
      result = Number(firstNumber) * Number(secondNumber);
      break;
    case "-":
      result = Number(firstNumber) - Number(secondNumber);
      break;
    case "+":
      result = Number(firstNumber) + Number(secondNumber);
      break;
  }

  firstNumber = result;
  secondNumber = "";
  screen.value = result;
  operator = null;
};

const handleAppendNumber = (e) => {
  if (isNaN(e.target.value) && !(e.target.value === ".")) return;

  if (operator && firstNumber) {
    secondNumber += e.target.value; 
    screen.value = secondNumber;
  } else if (screen.value === "0") { 
    firstNumber += Number(e.target.value);
    screen.value = firstNumber;
  } else {
    firstNumber += e.target.value;
    screen.value = firstNumber;
  }

  screen.focus();
  screen.setSelectionRange(screen.value.length, screen.value.length);
};

const handleAppendOperator = (e) => {
  if (e.target.value === "=") {
    calculate();
  } else if (e.target.value === "C") {
    screen.value = "0";
    firstNumber = "";
    secondNumber = "";
    operator = null;
  } else if (firstNumber) {
    screen.value = e.target.value;
    operator = e.target.value;
  } else {
    screen.value = e.target.value;
  }
};

export { selectScreen, handleAppendNumber, handleAppendOperator }
