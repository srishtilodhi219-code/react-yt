const quotes = ["A", "B","C",
"D","E","F","G","H","I","J","K","L","M","N","O"
];
const button = document.querySelector('button');
const quote = document.querySelector('h1');

button.addEventListener('click',()=>{
    const index = Math.floor(Math.random()*20);
    quote.textContent = quotes[index];

})