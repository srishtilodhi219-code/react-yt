let arr = [1,2,3,4,5];
//let a2.filtering = arr.filter((a)=>{
  //  return a<3;
//})
const compare = (number)=> number<3; 
compare(2);
//console.log(a2);
arr.fitering = function(compare){
    const ans = [];
    for(let num of this){
        if(compare(num)){
            ans.push(num);
        }
    }
    return ans;
}
const newArr = arr.fitering((num)=> num<3);
console.log(newArr);