// array is decleared
const set = [1 , 2 , 3, 4]
// variable of userinput
var userInput = Number(prompt("Enter any number"))
// make a new variable and add the new element in that array using push method
var new_value = set.push(userInput)
// make a new varibale and make a new array using slice method and store all the values and the newly added value in that array
var slice = set.slice(0 , userInput)
// alert the array
alert(slice)