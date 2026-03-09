const display = document.getElementById("display");

function append(value){
display.value += value;
}

function clearDisplay(){
display.value = "";
}

function calculate(){

try{

let result = eval(display.value);

if(result === Infinity || result === -Infinity){
display.value = "Cannot divide by 0";
return;
}

display.value = result;

}

catch{
display.value = "Error";
}

}

/* Keyboard Support */
document.addEventListener("keydown", function(e){

if((e.key >= "0" && e.key <= "9") || "+-*/.".includes(e.key)){
append(e.key);
}

if(e.key === "Enter"){
calculate();
}

if(e.key === "Backspace"){
display.value = display.value.slice(0,-1);
}

if(e.key === "Escape"){
clearDisplay();
}

});