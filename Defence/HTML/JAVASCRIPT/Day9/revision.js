 //const a = function(a,b){
  //  return a+b;
//}
//console.log(add(2,3));
// console.log(a(3,4));
// const square = x => x * x;
// console.log(square(5));
// function sumAll(...numbers){
//     let total = 0;
//     for(const num of numbers){
//         total+=num;
//     }
//     return total;
// }
// console.log(sumAll(1,2));
// console.log(sumAll(4,5,3));
// const person = {name:"Alice", age : 25};
// const updatePerson = {
//     ...person,
//     city: "NYC"
// };
// console.log(updatePerson);
// const olderPerson = {
//     ...person,
//     age : 30
// };
// console.log(olderPerson);
//const numbers = [1,2,3,4];
// function sum(...numbers){
//     console.log(numbers);
//     return numbers.reduce((total,num)=> total+num, 0);
// }
// console.log(sum(1,2,3,4,5));
// function introduce(greetings, ...names){
//     console.log(greetings);
//     console.log(names);
// }
// introduce("hello", "alice", "bob", "Charlie");


// This is your callback function. It's the "phone number" you'll leave behind.
// It describes what to do once the pizza is ready.
function pickUpPizza() {
  console.log("Pizza is ready! Driving to the store to pick it up.");
}


function orderPizza(callback) {
  
  
  console.log("Placing the pizza order...");

    console.log("Pizza is cooked!");
  
    callback();

  
}

// --- Let's run the program ---
// We call orderPizza and give it our pickUpPizza function as the callback argument.
orderPizza(pickUpPizza);

// This line will run immediately, while the pizza is still "cooking".
console.log("I'm not waiting at the store. I'm at home, coding.");
