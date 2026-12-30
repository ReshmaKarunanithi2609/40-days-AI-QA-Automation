let a = [3, 8, 5, 12, 7, 4];
let b=[];
let total =0;
for(const num of a){
    if(num%2==0){
        b.push(num);
        total=total+num;
        
    }
}
console.log(b);
console.log(total);