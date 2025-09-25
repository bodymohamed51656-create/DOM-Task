let container = document.createElement("div");
container.style.display = "flex";
document.body.appendChild(container);
container.classList.add("container")


let left = document.createElement("div");
container.appendChild(left);
left.classList.add("left")

 let img = document.createElement("img");
 img.src = "hero-desktop.jpg"
 container.appendChild(img)

 let h1 = document.createElement("h1")
 h1.innerHTML = "<span>we're</span>coming <br> soon"
 left.appendChild(h1);
 
 let p = document.createElement("p")
 p.innerHTML = "Hello fellow shoppers! We're currently building our new <br> fashion store.Add your email below to stay up-to-data with <br> announcements and our lunch deals."
 left.appendChild(p);

 let InputButton = document.createElement("div")
 InputButton.classList.add("InputButton")
left.appendChild(InputButton)

let input = document.createElement("input")
 input.type = "email";
 input.placeholder = "Email Address"
InputButton.appendChild(input)

 let button = document.createElement("button")
 button.innerHTML = "&#8594"
InputButton.appendChild(button)
