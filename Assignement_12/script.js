// make a userinput table generator using js

let userinput= Number(prompt("Enter the no :"));
let limit = Number(prompt("Enter the limiting value :"));
for(let i=1 ; i<=limit ;i++){
    console.log( userinput + " X " + i + " = " + i*userinput);
}