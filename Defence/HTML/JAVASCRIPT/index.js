// const user = {
//     name : "srishti",
//     age : 19,
//     emailId :"gmail.com",
//     amount: 3400,
//     greeting : function(){
//     // console.log("hello world");
//     return 20;
// }
// }
//  const va = user .greeting();
//  console.log(va);
// console.log(user);
// console.log(typeof user);
// console.log(user.age);
// CRUD operation : create read update delete
// user.aadhar = 21223;
// console.log(user.aadhar);
// user.amount = 5000;
// console.log(user);
// for(let keys of Object.keys(user)){
// console.log(keys);
// }
// for (let values of Object.values(user)){
//     console.log(values);
// } 
// let tasks =["wash"];
// 
// tasks.unshift("clean");
// console.log(tasks);
// tasks.shift();
// console.log(tasks);
// let marks = [2,5,6,7,1];
// for(let i = 0; i<marks.length; i++){
//     console.log(`${marks[i]}`);
// }
// let scores = [98, 85, 100];
// let total = 0;

// // The loop runs as long as `i` is less than the array's length.
// for (let i = 0; i < scores.length; i++) {
//   console.log(`Processing score at index ${i}: ${scores[i]}`);
//   total = total + scores[i];
// }

// console.log(`The total score is: ${total}`); // 283

// let months = ["jan", "mar", "april"];
// months.splice(0,2);
// months.splice(2,0,"feb");
// months.splice(1,2,"feb","may");
// let m = months.slice(1,2);

// console.log(m);
// console.log(months);
// const arr = ["a","b"];
// const arr3 = ["c", "d"];
// const arr1 = [...arr];
// const arr2 = [...arr3, ...arr1];
// console.log(arr2);
// let names = ["Alice", "Bob","Charlie"];
// for(let name of names){
//     console.log(`hello, ${name}!`);
// }
// const arr1 = ["a", "b"];
// const arr2 = ["c", "d"];

// // Make a copy
// const copyOfArr1 = [...arr1];
// console.log(copyOfArr1); // ["a", "b"]

// // Combine two arrays
// const combined = [...arr1, ...arr2];
// console.log(combined); // ["a", "b", "c", "d"]

// // Add elements in the middle
// const withMiddle = [...arr1, "x", "y", ...arr2];
// console.log(withMiddle); // ["a", "b", "x", "y", "c", "d"]

const car = {
    make: " honda",
    model: "civic",
    year: 2021
};
// console.log(Object.entries(car));
for(const key of Object.entries(car)){
  console.log(`${key},  ${car[key]}`);
    // console.log(key);
 }

// const copy = {...car};
// year.car = 2022;
// console.log(car.year);
// const original = { name: "Alice", age: 30 };

// Using spread syntax (most common and modern)
// const copy = { ...original };

// copy.age = 31;

// console.log(original.age); // 30 (The original is safe!)
// console.log(copy.age);     // 31
