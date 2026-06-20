function add(numOne, numTwo) {
  console.log("added");
  return Number(numOne) + Number(numTwo);
}

function subtract(numOne, numTwo) {
  return Number(numOne) - Number(numTwo);
}

function multiply(numOne, numTwo) {
  return Number(numOne) * Number(numTwo);
}

function divide(numOne, numTwo) {
  return Number(numOne) / Number(numTwo);
}

function operate(numOne, numTwo, operator) {
  switch (operator) {
    case "add":
      return add(numOne, numTwo);
      break;
    case "subtract":
      return subtract(numOne, numTwo);
      break;
    case "multiply":
      return multiply(numOne, numTwo);
      break;
    case "divide":
      return divide(numOne, numTwo);
      break;
  }
}

const display = document.querySelector("#display");
const calculator = document.querySelector("#calculator");
let numOne, numTwo;
let operator = undefined;
let resultComputed = false;

calculator.addEventListener("click", (event) => {
  if (event.target.classList.contains("num")) {
    if (resultComputed === true) {
      display.value = "";
      resultComputed = false;
    }
    display.value += event.target.dataset.content;
  } else if (event.target.classList.contains("operator")) {
    if (typeof operator === "undefined" && display.value !== "") {
      numOne = display.value;
      operator = event.target.dataset.content;
      console.log(operator);
      display.value = "";
    } else if (
      typeof numOne !== "undefined" &&
      typeof operator !== "undefined" &&
      display.value !== ""
    ) {
      numTwo = display.value;
      let result = operate(numOne, numTwo, operator);
      display.value = result;
      numOne = result;
      numTwo = "undefined";
      operator = event.target.dataset.content;
      resultComputed = true;
    }
  } else if (event.target.classList.contains("clear")) {
    display.value = "";
    numOne = undefined;
    numTwo = undefined;
    operator = undefined;
  } else if (event.target.classList.contains("equal")) {
    if (typeof operator !== "undefined" && display.value !== "") {
      numTwo = display.value;
      let result = operate(numOne, numTwo, operator);
      console.log(result);
      display.value = result;
      numOne = result;
      numTwo = "undefined";
      operator = "undefined";
      resultComputed = true;
    }
  }
});
