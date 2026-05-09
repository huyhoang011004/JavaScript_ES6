const myArray = [1, 2, 3, 4];
// const myList = myArray.map((item) => item * 2);
// Bên hàm map là function
// const a = () => {}
const myList = myArray.map((item, index) => {
  console.log(item, index);
  return item * 2;
});

const newArray = [];
for (let i = 0; i < myArray.length; i++) {
  newArray.push(myArray[i] * 2);
}

console.log(myList, newArray);

const ages = [32, 33, 16, 40];
// const result = ages.filter(checkAdult);
// function checkAdult(age) {
//   return age >= 18;
// }
const result = ages.filter((age) => {
  return age >= 18;
});

console.log(result);
