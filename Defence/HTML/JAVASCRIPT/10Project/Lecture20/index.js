
const users = [
  {
    name: "Rahul Sharma",
    pic: "https://randomuser.me/api/portraits/men/1.jpg",
    bio: "Love coding and coffee ☕"
  },
  {
    name: "Priya Singh",
    pic: "https://randomuser.me/api/portraits/women/2.jpg",
    bio: "Frontend developer & designer 🎨"
  },
  {
    name: "Amit Verma",
    pic: "https://randomuser.me/api/portraits/men/3.jpg",
    bio: "Java enthusiast 🚀"
  },
  {
    name: "Sneha Patel",
    pic: "https://randomuser.me/api/portraits/women/4.jpg",
    bio: "Tech + Travel lover 🌍"
  },
  {
    name: "Karan Mehta",
    pic: "https://randomuser.me/api/portraits/men/5.jpg",
    bio: "Gym and coding 💪"
  },
  {
    name: "Anjali Gupta",
    pic: "https://randomuser.me/api/portraits/women/6.jpg",
    bio: "UI/UX designer ✨"
  },
  {
    name: "Vikas Yadav",
    pic: "https://randomuser.me/api/portraits/men/7.jpg",
    bio: "Backend developer ⚙️"
  }
];
// async function github() {
//     console.log("hello world");
//     const response = await fetch("https://api.github.com/users");
//     const data = await response.json();
//     console.log(data);

//     const parent = document.getElementById("first");

//     for(let users of data){
//         const element = document.createElement("div");
//         element.classList.add("user");
//         const image = document.createElement("img");
//         image.src =user.avatar_url;
        

//         const userName = document.createElement("h2");
//         userName.textContent = user.login;

//         const anchor = document.createElement("a");
//         anchor.href = user.html_url;
//         anchor.textContent  ="visit Profile";
//         element.appendChild(image);
//         element.appendChild(userName);
//         element.appendChild(anchor);
//         element.append(element);
//     }
    
// }

//const response = greet();
 
 
 
//  function myfunction(){
//   return Promise.resolve("hello");
//  }
//  const response = new Promise((resolve, reject)=>{
//   setTimeout(()=>{
//     const success = true;
//     if(success){
//       resolve("success!")
//     } else {
//       reject("failed");
//     }
//   },2000);
//  });

//  const promise = new Promise((resolve,reject)=>{
//   console.log("state panding");
//   setTimeout(()=>{
//     reject("Done");
//     console.log("STATE FULFILLED");
//   },5000);
//  });

//  function checkAge(age){
//   return new Promise((resolve, reject)=>{
//     if(age>=18){
//       resolve("Access granted");
//     } else {
//       reject("Access denied");
//     }
//   });
//  }

//  //usage
//  const ageCheck = checkAge(20);
//  function fetchUserData(userId){
//   return new Promise((resolve,reject)=>{
//     console.log(`fetching user ${userId}...`);
//     setTimeout(()=>{
//       const user = {
//         id: userId,
//         name: "john Doe"
        
//       };
//       resolve(user);
//     },2000);
//   });
//  } 
//  const a  =fetchUserData(123);
//  console.log(a);
 
//  function divideNumbers(a,b){
//   return new Promise((resolve, reject)=>{
//     if(b===0){
//       reject("cannot divide by zero");
//     } else {
//       resolve(a/b);
//     }
//   });
//  }
//  const a = divideNumbers(4,0);
//  console.log(a);

// promise.then((result)=>{
//   console.log(result);
// });

//  function fetchData(){
//   return new Promise((resolve, reject)=>{
//     setTimeout(()=>{
//       const success = Math.random() > 0.5;
//       if(success){
//         resolve({data : "some data"});
//       }
//       else {
//         reject("network error");
//       }
//     },2000);
//   });
// }
// // consuming the promise: 
// fetchData().then((result)=>{
//   console.log("success :"  , result);

// })
// .catch((error)=>{
//   console.log("error : ", error);
// })
// .finally(()=>{
//   console.log("request completed");
// });


// function step1(){
//   return new Promise((resolve)=>{
//     setTimeout(()=>{
//       console.log("Step 1 complete");
//       resolve("Result from step 1");
//     },2000);
//   })
// }
// function step2(previousResult){
//   return  new Promise((resolve)=>{
//       setTimeout(()=>{
//         console.log("Step 2 complete, got :", previousResult);
//         resolve("Result from step 2");
//       },1000);                                          
//   }) ;                                                        
// }

// step1()
// .then((result1)=>{
//   return step2(result1);
// })
// .then((result2)=>{
//   return step3(result2);
// })
// .then((finalResult)=>{
//   console.log("all done : ", finalResult);
// })
// .catch((error)=>{
//   console.error("something falied: ", error)
// });

// async function myFunction() {
//   return "Hello"; 
// };
// function myFunction(){
//   return Promise.resolve("hello");
// };
// async function fetchData() {
//   const response = await fetch('https://api.example.com/data');
//   const data = await response.json();
//   return data;
// }
// function getUser(){
//   return fetch('/api/user')
//   .then(response=>response.json())
//   .then((user)=>{
//     return fetch(`/api/posts/${user.id}`);
//   })
//   .then((response)=>{
//      return response.json()
//   })
//   .then((posts)=>{
//     console.log(posts);
//     return posts ;
//   })
//   .catch((error)=>{
//     console.error(error);
//   });
  
// }

async function getUser(){
  try{
    const response = await fetch('/api/user');
    const user = await response.json();
    const postResponse = await fetch(`/api/posts/${user.id}`);
    const posts = await postResponse.json();

    console.log(posts);
    return posts;


  }
}

