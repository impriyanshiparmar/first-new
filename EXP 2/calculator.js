"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question("Enter first number: ", function (num1) {
    rl.question("Enter second number: ", function (num2) {
        rl.question("Enter operator (+, -, *, /): ", function (op) {
            var a = parseFloat(num1);
            var b = parseFloat(num2);
            var result;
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
                    }
                    else {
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
