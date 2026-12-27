functions
function res(a,b){
    console.log("res")
    console.log(a+b)
}
return res(10,20)
//function exprsession
const race=function(){
    console.log("reshma");
};
race();
//fuctions with parameters
function res(a,b){
    return(a+b)}
   
let add =res(10,20);
console.log(add);

// fuctions ,return and console.log
function a(a,b){
    console.log(a,b)
}
function b(a,b){
    return(a+b)
}
a(2,3);
let ab =b(3,2);
console.log(ab*2)

// arrow function 1 problem
const add =(a,b) =>{
    return a*b;
};
console.log(add(4,5));
//arrow function 2 problem
const race =(n,m)=>{
    return n*m;
};
console.log(race(20,30));

//local variable and scope variable

let a = "first";
function b(){
    let message="reshma ";
    console.log(message);
    console.log(a);
}
return b();

//default value
function nam(add,greeting="hello"){
    console.log(add,greeting);
}
nam("reshma");
nam("reshma","hi");

//keywords aruguments
function a({name,myname}){
    console.log(`hi${name}this is ${myname}`);
}
a({name:"resh",myname:"race"});