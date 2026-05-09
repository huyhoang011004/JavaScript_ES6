// const person = { name: 'Eric', age: 26, eyeColor: 'black', like: 'girl' };
// const name = person.name;
// const age = person.age;
// console.log(name); //Eric
// console.log(age); //26

const person = { name: "Eric", age: 26, eyeColor: "black", like: "girl" };
const { age, name } = person;
// console.log(name); //Eric
// console.log(age); //26

const city = ["ha noi", "da nang", "sai gon", "ca mau"];

const [city1, city2, , city3] = city;
// console.log(city1, city2, city3);

const react = ["facebook", "all-in-one", "javascript"];
let [, , x] = react;
console.log(x);

const dev = { salary: 2000, tool: "laptop", like: "bugs" };
const { like: hoang } = dev;
console.log(hoang);
