class Animal {
  eat(): void {
    console.log("Animal is eating");
  }
}

class Dog extends Animal {
  bark(): void {
    console.log("Dog is barking");
  }
}

let d = new Dog();
d.eat();
d.bark();

