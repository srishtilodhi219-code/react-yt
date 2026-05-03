// library - feature ko implement
// - GSAP 
// - ReactJS 

// framework
// -NextJS
// -Angular
// const element1 = document.createElement('h1');
// element1.textContent = 'Hello Coders';
// element1.className = 'element';
// element1.id = 'first';
// element1.style.fontSize = "30px";
// element1.style.backgroundColor = "orange";
// element1.style.color = "white";

// const React = {
//      createElement: function(tag, attributes, children){
//     const element = document.createElement(tag);
//     element.textContent = children;

//     for(const key in attributes){
//         if(key === 'style'){
//             Object.assign(element.style, attributes.style);
//         }
//         else{
//         element[key] = attributes[key];
//         }
//     } 
//     return element;
// }

    
// }

// const ReactDom = {
//     render : function(child, parent){
//         parent.append(child);
//     }
// }


 //const element1 = React.createElement("h1", {className:"element", id:"first", style: {fontSize:"30px" ,backgroundColor:"orange" , color:"white"}},"hello coder army"); 

 //const root = document.getElementById('root');
// const element2 = React.createElement('h2',{className: "element",id:"second",style:{ backgroundColor:"green",fontSize: "20px", color:"black"}},"strike is coming");
// //const root = document.getElementById('root')
// root.append(element2);
//  root.append(element1);
//  ReactDom.render(element1,root);

//  const a = 10;
//   export default a;
//  export const arr = [1,2,3,4,5]

function createElement(tag, attributes, children){
    const element = document.createElement(tag);
    element.textContent = children;

    for(const key in attributes){
        if(key==='style'){
            Object.assign(element.style, attributes.style);
        }
        else{
            element[key] = attributes[key];
        }
    }
    return element;

}
// const React = {
    
//     createElement : function(tag, attributes, children){
//     const element = document.createElement(tag);
//     element.textContent = children;

//     for(const key in attributes){
//         if(key==='style'){
//             Object.assign(element.style, attributes.style);
//         }
//         else{
//             element[key] = attributes[key];
//         }
//     }
//     return element;

// }
// }
// const ReactDOM = {
//     render : function (child,parent){
//         parent.append(child);
//     }
// }
const element1 = React.createElement("h1", {className: "element" , id: "first", style:{fontSize:"30px", background:"orange", color:"white"}}, "Hello code Army");
const element2 = React.createElement("h2", {className: "element" , id: "second", style:{fontSize:"20px", background:"pink", color:"green"}}, "Strike is launched");
 const root = document.getElementById('root');
// root.append(element1);
// root.append(element2);
ReactDOM.render(element1,root);
ReactDOM.render(element2, root);