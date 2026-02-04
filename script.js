// Task 1: Select Element by ID
let Heading = document.getElementById("Heading");
Heading.innerHTML="DOM Element Selected by ID";


// Task 2: Select Elements by Tag Name
let paragraph =document.getElementsByTagName("p");
paragraph[0].innerText="First paragraph updated";

// Task 3: Select Elements by Class Name
let buttons=document.getElementsByClassName("btn");
buttons[1].innerText="click me";

// Task 4: Use querySelector
let Heading2= document.querySelector("h4")
Heading2.style.color="blue";

// Task 5: Use querySelectorAll
let item=document.querySelectorAll("li");
item.forEach(item=>{
    item.style.color="green";
});

// Task 6: Change Style Using Selected Element
 let para = document.querySelector(".para");
 para.style.fontSize="20px";
 para.style.color="red";
 para.style.backgroundColor="aqua";

