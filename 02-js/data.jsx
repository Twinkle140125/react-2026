// JSX -> JavaScript XML 
// JSX is a syntax extention that lets you write HTML like code inside JavaScript . It's primarily used in react.

// Vanila.js (pure form or original form of javaScript) 

   
function createElementJS(){
    const h1 = document.createElement("h1");    
    const p = document.createElement("p");

    h1.setAttribute("class", "heading");
    const body = document.querySelector("body");
    body.appened(h1, p);
}

createElementJS();

//Using JSX:
// 
function createElementJS(){

}