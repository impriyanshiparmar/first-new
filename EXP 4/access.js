var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Person = /** @class */ (function () {
    function Person() {
        this.name = "John";
        this.age = 25;
        this.city = "Pune";
    }
    Person.prototype.showPublic = function () {
        console.log("Public Name:", this.name);
    };
    Person.prototype.showPrivate = function () {
        console.log("Private Age:", this.age);
    };
    Person.prototype.showProtected = function () {
        console.log("Protected City:", this.city);
    };
    Person.prototype.accessInsideClass = function () {
        this.showPrivate(); // allowed
        this.showProtected(); // allowed
    };
    return Person;
}());
// Child class
var Employee = /** @class */ (function (_super) {
    __extends(Employee, _super);
    function Employee() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Employee.prototype.showChild = function () {
        console.log("Child accessing protected:", this.city);
        this.showProtected();
    };
    return Employee;
}(Person));
var p = new Person();
var e = new Employee();
p.showPublic(); // OK
p.accessInsideClass(); // OK (can access private inside class)
// p.age ❌ NOT allowed (private)
// p.city ❌ NOT allowed (protected)
e.showChild();
