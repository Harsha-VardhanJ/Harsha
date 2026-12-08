/* for (let i = 0; i < 5; i++) {
  console.log("Iteration number: " + i);
}

let power = 1;
while (power < 10) {
  console.log("Power level: " + power);
  power++; 
} 

let count = 0;
do {
  console.log(count);
  count++;
} while (count < 3); */

/* const fruits = ["Apple", "Banana", "Cherry"];
for (const fruit of fruits) {
  console.log(fruit);
} */

const car = { make: "Tesla", model: "S", year: 2024 };
for (const key in car) {
  console.log(key + ": " + car[key]);
}

const fruits = ['apple', 'banana'];
fruits.forEach(fruit => console.log(fruit));

const months = ['Jan', 'March', 'April'];
months.splice(1, 0, 'Feb'); // Inserts 'Feb' at index 1
// months is now ['Jan', 'Feb', 'March', 'April']
console.log(months)


const greet = function(name){
  return `Hello ${name}`
}

console.log(greet('Harsha'));

// Arrow Function
const arrowGreet = () => 'Hello World!';

console.log(arrowGreet());


let marks = [100, 200, 300];
let total = marks.reduce((temp, mark) => temp + mark, 0);
console.log(total);



let array1 = [1, 4, 9, 16, 20, 30];
let squares = array1.map(num => num * num).reduce((sum, temp) => sum + temp, 0);
console.log(squares);

let evenNums = array1.filter(num => num % 2 === 0);
console.log(evenNums);