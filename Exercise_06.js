class Car {
  constructor(model, year) {
    this.model = model;
    this.year = year;
  }

  details() {
    return `Model: ${this.model} Engine ${this.year}`;
  }
}
class Sedan extends Car {
  constructor(model, year, balance) {
    super(model, year); // call the parent constructor with model & year
    this.balance = balance;
  }

  info() {
    return `${this.model} has balance of $${this.balance.toFixed(2)}`;
  }
}
// Test cases
const car2 = new Car('Pontiac FireBird', 1976);
console.log(car2.details());
const sedan = new Sedan('Volvo SD', 2018, 30000);
console.log(sedan.info());
