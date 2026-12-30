
//1)if statement
const readline=require("readline-sync")
var a = readline.question("Enter the value:");

if (a >18) {
    console.log("true");
}
else if(a==18){
    console.log("false");
}
else{
    console.log("heloooo")
    
}

//Write a program to check whether a number is positive.node
var a=20;

if(a>0){
    console.log("Postive number")
}
//Write a program to check whether a number is negative.
let a= -9;
if(a>0){
    console.log("Negative number")
}
//Write a program to check whether a number is even or odd.
var e = 28;
if(e/2){
    console.log("the number is even")
}
else{
    console.log("The number is odd")
}
//Write a program to check whether a person is eligible to vote.
var d = 19
if(d>=18){
    console.log("Your are eligible")
}
else{
    console.log("your are not eligible ")
}
//Write a program to check whether a number is greater than 100.

var i=10
if(i>100){
    console.log("the number is greater than 100")
}
else{
    console.log("NOT GREATER THAN")
}