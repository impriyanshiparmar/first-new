class Person {

  public name: string = "John";
  private age: number = 25;
  protected city: string = "Pune";

  public showPublic(): void {
    console.log("Public Name:", this.name);
  }

  private showPrivate(): void {
    console.log("Private Age:", this.age);
  }

  protected showProtected(): void {
    console.log("Protected City:", this.city);
  }

  public accessInsideClass(): void {
    this.showPrivate();     // allowed
    this.showProtected();   // allowed
  }
}

// Child class
class Employee extends Person {

  showChild(): void {
    console.log("Child accessing protected:", this.city);
    this.showProtected();
  }
}

let p = new Person();
let e = new Employee();

p.showPublic();          // OK

p.accessInsideClass();   // OK (can access private inside class)

// p.age ❌ NOT allowed (private)
// p.city ❌ NOT allowed (protected)

e.showChild();