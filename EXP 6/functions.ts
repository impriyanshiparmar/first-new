function add(a: number, b: number): number {
  return a + b;
}

console.log("Named Function:", add(10, 5));



let multiply = function (a: number, b: number): number {
  return a * b;
};

console.log("Anonymous Function:", multiply(4, 3));



let subtract = (a: number, b: number): number => {
  return a - b;
};

console.log("Arrow Function:", subtract(10, 4));



function greet(name: string, age?: number): void {
  console.log("Name:", name);

  if (age) {
    console.log("Age:", age);
  }
}

greet("Priya");
greet("Priya", 21);



function welcome(name: string = "Guest"): void {
  console.log("Welcome", name);
}

welcome();
welcome("Priya");



