 let nm = document.querySelector("#name");
 let form = document.querySelector("form");
 let email = document.querySelector("#email");
 let password = document.querySelector("#paassword");
    form.addEventListener("submit",(e)=>{
        e.preventDefault();
const emailregex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const passwordregex =/ ^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
let ans = emailregex.test(email.value);
console.log(ans);
       
    })
 