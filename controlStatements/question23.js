// 23. Calculator using Switch
// Perform:
// Addition
// Subtraction
// Multiplication
// Division
// Example:
// 10 + 20


let num1 = 10;
let num2 = 20;
let operator = "+";

switch (operator) {

    case "+":
        console.log("Addition :", num1 + num2);
        break;

    case "-":
        console.log("Subtraction :", num1 - num2);
        break;

    case "*":
        console.log("Multiplication :", num1 * num2);
        break;

    case "/":
        console.log("Division :", num1 / num2);
        break;

    default:
        console.log("Invalid Operator");

}