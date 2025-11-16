const car = ["Civic", "Honda", "2018"];
let [name, model, year] = car;

function sum(...numbers) {
  return numbers.reduce((acc, number) => acc + number, 0);
}

const person = {
  name: "Oleksandra",
  age: "21",
};

const jobInfo = {
  position: "Designer",
  company: "CreativeSolutions",
};

const combined = {
  ...person,
  ...jobInfo,
};

console.log(car);
console.log(sum(10, 25, 30, 45, 100, 260, 5000));
console.log(combined);
