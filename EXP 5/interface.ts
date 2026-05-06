interface Person {
  name: string;
  age: number;

  display(): void;
}

class Student implements Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  display(): void {
    console.log("Name:", this.name);
    console.log("Age:", this.age);
  }
}

let s = new Student("Priya", 20);
s.display();