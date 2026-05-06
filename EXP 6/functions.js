function add(a, b) {
    return a + b;
}
console.log("Named Function:", add(10, 5));
var multiply = function (a, b) {
    return a * b;
};
console.log("Anonymous Function:", multiply(4, 3));
var subtract = function (a, b) {
    return a - b;
};
console.log("Arrow Function:", subtract(10, 4));
function greet(name, age) {
    console.log("Name:", name);
    if (age) {
        console.log("Age:", age);
    }
}
greet("Priya");
greet("Priya", 21);
function welcome(name) {
    if (name === void 0) { name = "Guest"; }
    console.log("Welcome", name);
}
welcome();
welcome("Priya");
