// let x = document.querySelector("h2");
// x.innerText = x.innerText +" from youtube"
// console.log(x.innerText)

// let divs = document.querySelectorAll(".block")
// let idx = 1;
// for( div of divs){
//     div.innerText=`new value ${idx}`
//     idx++;
// }
let button = document.createElement("button");
button.innerText="click me"
button.style.backgroundColor = "red"
button.style.color="white"
document.querySelector("body").prepend(button)

let para = document.querySelector("p");
para.classList.add('newpara');

