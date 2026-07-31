// Get display

const display = document.getElementById("display");

// Get every button

const buttons = document.querySelectorAll("button");

// Add click event to every button

buttons.forEach(button=>{

button.addEventListener("click",()=>{

const value=button.textContent;

// Clear

if(value==="AC"){

display.value="";

return;

}

// Delete

if(value==="DEL"){

display.value=display.value.slice(0,-1);

return;

}

// Calculate

if(value==="="){

calculate();

return;

}

// Append

display.value+=value;

});

});

// Function to evaluate expression

function calculate(){

try{

let result=eval(display.value);

if(result===Infinity){

display.value="Error";

}else{

display.value=result;

}

}

catch{

display.value="Error";

}

}

// Keyboard Support

document.addEventListener("keydown",(e)=>{

const key=e.key;

// Numbers

if(/[0-9]/.test(key)){

display.value+=key;

}

// Operators

if(["+","-","*","/","(",")","."].includes(key)){

display.value+=key;

}

// Enter

if(key==="Enter"){

e.preventDefault();

calculate();

}

// Backspace

if(key==="Backspace"){

display.value=display.value.slice(0,-1);

}

// Escape

if(key==="Escape"){

display.value="";

}

});