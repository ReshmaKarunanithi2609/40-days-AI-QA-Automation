//objects and methods

const race={
    name:"reshma",
    age:28,
    r:function(){
        console.log(`my name ${this.name} and ${this.age}`)
    }  
}
console.log(race.name);
race.r();
//nested objects
const re={
    name:"reshma",
    age:26,
    address:{
        city:"perambalur",
        country:"India"
    }
}
console.log(re.address.city);

//Dot notation
console.log(re.name);
console.log(re["age"]);