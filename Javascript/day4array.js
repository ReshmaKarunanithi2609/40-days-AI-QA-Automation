//array
/*
let a =["apple","orange","mango"];
console.log(a);
console.log(a[1]);//array index
console.log(a.length);//array len
a[2]="graphes";//changing the element
console.log(a);
a.push("res");//adding the element
console.log(a);
a.pop();
a.unshift("reshma");
console.log(a);
a.shift();
console.log(a);*/
let a=[2,3,4,5,6]; 
a.forEach(a => {
    console.log(a);//for each
});
const doubled =a.map(a=>a*2); 
    console.log(doubled);//map
const bigger =a.filter(a=>a>4);//filter
    console.log(bigger);
const f=a.find(a=>a>5);//find
    console.log(f);