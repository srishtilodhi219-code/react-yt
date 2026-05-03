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

function showUsers(arr){
    arr.forEach(element => {
        const card = document.createElement("div");
        card.classList.add("card");
        const img = document.createElement("img");
        img.src = element.pic;
        img.classList.add("bg-img");

        //cerate blurred-layer div
        const blurredLayer = document.createElement("div");
        blurredLayer.style.backgroundImage = `url(${element.pic})`;
        blurredLayer.classList.add("blurred-layer");

        //create content div
        const content = document.createElement("div");
        content.classList.add("content");

        //create h3 and paragraph
        const heading = document.createElement("h3");
        heading.textContent = element.name;

        const para = document.createElement("p");
        para.textContent = element.bio;


        // append haeding and paragraph to content 
        content.appendChild(heading);
        content.appendChild(para);

        card.appendChild(img);
        card.appendChild(blurredLayer); 
        card.appendChild(content);

        document.body.appendChild(card);
    });
};
showUsers(users);
