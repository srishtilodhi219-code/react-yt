// function greeting(){
//     console.log("hello coder army, Stike is coming on 18 0ctober");
//     return 10;
//}
//greeting();
// function addNumber(num1, num2, num3=0, num4=0){
//     const sum = num1+num2+num3+num4;
//     console.log(sum);

// }
//greeting();

//rest operator
function addNumber(...num){
    let sum = 0; 
    for(let n of num){
      sum+=n;  
         
    }
    console.log(sum);

}
addNumber(8,3);
addNumber(3,4,4,5); 
//console.log(greeting());

const arr = [10,20,30,40,50];
const arr1 = [30,60,90];
//const [first,second,...num] = arr;
//console.log(first,second,num);
const ans = [...arr,...arr1];
console.log(ans);