//Write a program to print numbers from 1 to 20 using a for loop.


for(let i=0;i<=20;i++){
    console.log(i)
}

for(let a=0;a<=5;a++){
    console.log(a)
}
//Print odd numbers from 1 to 19.

for (let i=1;i<20;i+=2){
    console.log(i)
}
//Print numbers from 10 to 1 (reverse order).
for (let i=10;i>=1;i--){
    console.log(i)
}
//Print multiples of 5 from 5 to 50.

for(let i=5;i<=50;i+=5){
    console.log(i)
}
//while loop
//Write a program to print numbers from 1 to 10 using a while loop.

let a =1;
 while(a<=10){
    console.log(a);
    a++;
 }
    
//Print numbers from 20 to 1.
 let a=20;
 while(a>=1){
    console.log(a);
    a--;
 
  
    //Print even numbers from 2 to 20.
var i =2;
while(i<=20){
    console.log(i);
    i+=2;
}

//Print odd numbers from 1 to 19.
var i=1;
while(i<=19){
    console.log(i);
    i+=2;
}

//Find the sum of numbers from 1 to 10.

let i=1;
let sum =0;
while(i<=10){
    
    sum+=i;
    i++;
}
console.log(sum); 

//Print the multiplication table of 5.
let i=5;
while(i<=50){
    console.log(i);
    i+=5;
}
//continue problem
for(let i=1;i<=10;i++){
    if(i==5){
        continue;}
    console.log(i)
}
//break
for(a=1;a<=20;a++){
    if(a==10){
        break;
    }
    console.log(a)
}
