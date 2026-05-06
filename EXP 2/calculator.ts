import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter first number: ", (num1) => {
  rl.question("Enter second number: ", (num2) => {
    rl.question("Enter operator (+, -, *, /): ", (op) => {

      let a: number = parseFloat(num1);
      let b: number = parseFloat(num2);
      let result: number;

      switch (op) {
        case "+":
          result = a + b;
          console.log("Result:", result);
          break;

        case "-":
          result = a - b;
          console.log("Result:", result);
          break;

        case "*":
          result = a * b;
          console.log("Result:", result);
          break;

        case "/":
          if (b !== 0) {
            result = a / b;
            console.log("Result:", result);
          } else {
            console.log("Cannot divide by zero");
          }
          break;

        default:
          console.log("Invalid operator");
      }

      rl.close();
    });
  });
});