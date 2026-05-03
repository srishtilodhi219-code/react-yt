// function handClick(){
//     const element = document.getElementById("first");
//     element.textContent = "Strike is Coming"; 
// }
// const element = document.getElementById("first");
// element.onclick =function handClick(){
//     element.textContent = "strike is coming";
// }
// element.addEventListener('click' , ()=>{
//     element.textContent  = "i am the best";
// })
// element.addEventListener('click', ()=>{
//     element.style.backgroundColor = "brown";
// })
// const child = document.getElementById("child1");
// child.addEventListener('click',()=>{
//    // child.textContent = "i am clicked";
//     console.log("i am clicked");
// })
// const parent = document.getElementById("parent");
// console.log(parent.children);
// for(let child of parent.children){
//     console.log(child);
//     child.addEventListener('click', ()=>{
//         child.textContent = "i am clicked"
//     })
// }
const grandparent = document.getElementById("grandparent");
grandparent.addEventListener('click', (e)=>{
    console.log(e);
    console.log("Grandparent is clicked");
})
const parent = document.getElementById("parent");
parent.addEventListener('click',()=>{
    console.log("parent is clicked");
})
const child = document.getElementById("child");
child.addEventListener('click',()=>{
    console.log("child is clicked");
})