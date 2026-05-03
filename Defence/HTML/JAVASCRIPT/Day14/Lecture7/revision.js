
// function getData(dataId,getNextData){
//     setTimeout(()=>{ console.log("data",dataId);
//     if(getNextData){
//         getNextData();
//     }
// },2000);
// }

// getData(1,()=>{
//     getData(2,()=>{
//         getData(3);
//     });
// });

// let promise = new Promise((resolve, reject)=>{
//     console.log("i am a promise");
//   //  resolve("success");
//    // reject("failure");
    
// });

// 

const URL = "https://cat-fact.herokuapp.com/facts";

// const getFacts = async()=>{
//     console.log("getting data.....")
//     let response = await fetch(URL);
//     console.log(response);
// };

const getFacts = async ()=>{
    console.log("getting data.....")
    let response = await fetch(URL);
console.log(promise);

}