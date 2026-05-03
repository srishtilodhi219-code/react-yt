//console.log("hello");
//alert("hello");
//let element = document.createElement("h1");
//h2.textcontent = "my name is"
//h1.append(element);
let div = document.querySelector("div");
console.log(div);
let id = div.getAttribute("id");
console.log(id);
let name = div.getAttribute("name");
console.log(name);
let para = document.querySelector("p");
//console.log(document.querySelector("p").getAttribute("class"))
console.log(para.getAttribute("class"));
//console.log(paragraph.querySelector())
console.log(para.setAttribute("class","newclass"));
div.style.backgroundColor = "red";
div.style.backgroundColor = "purple";
div.innerText = "see you"
let btn = document.createElement("buttton");
console.log("btn");
btn.innerText = "click me!"
let modebtn = document.querySelector("button");

let body = document.querySelector("body");
let currMode = "light";
modebtn.addEventListener("click", ()=>{
    if(currMode==="light"){
        currMode = "dark";
        body.classList.add("dark");
        body.classList.remove("light");
       // body.style.backgroundColor = "black";
    } else {
        currMode = "light";
        body.classList.add("light");
        body.classList.remove("dark");
         //body.style.backgroundColor = "white";
    }
    console.log(currMode);
});