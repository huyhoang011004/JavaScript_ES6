const numbersOne = [1, 2, 3];
const numbersTwo = [4, 5, 6];
const numbersCombined = [...numbersOne, ...numbersTwo]; // [1,2,3,4,5,6]
// const numbersCombined = [...numbersTwo, …numbersOne];

const myVehicle = {
  brand: "Ford",
  model: "Mustang",
  color: "red",
};
const updateMyVehicle = {
  type: "car",
  year: 2021,
  color: "yellow",
};
const myUpdatedVehicle = { ...myVehicle, ...updateMyVehicle };

const state = {
  name: "Hoi Dan IT",
  age: 22,
};

const newState = {
  ...state,
  age: 23,
};

const arrayOne = ["a", "b", "c"];
const arrayTwo = [1, 2, 3];
const arraysCombined = [];
function sum(x, y, z) {
  return x + y + z;
}
const numbers = [1, 2, 3];
console.log(sum(...numbers));
