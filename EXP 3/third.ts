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

class Cat extends Animal {
  meow(): void {
    console.log("Cat is meowing");
  }
}

let d = new Dog();
let c = new Cat();

d.eat();
d.bark();

c.eat();
c.meow();