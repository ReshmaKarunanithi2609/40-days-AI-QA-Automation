//Asynchronous and synchronous
//synchronous
console.log("res");
console.log("ma");
console.log("reshma");
//Asynchronous
console.log("reshma");
setTimeout(() => {
    console.log("heloooooooooooo");
    
}, 2000);
console.log("kani");
//callback
function race(name,callback){
    console.log(`my name is ${name}`);
    callback();
}
function finish(){
    console.log("my age is 25");
}

race("reshma",finish);
//promise
const task=new Promise((resolve,reject)=>{
    const success=false;
    if(success){
    resolve("successly exicuited");}
    else{
        reject("not exicuted")
    }
}
);
task
.then(result =>console.log(result))
.catch(error =>console.log(error));
//async
function race(){
    return new Promise(resolve=>{
        setTimeout(()=>resolve("heloo"),1000);
    })
}
async function showMessage(){
    const r=await race();
    console.log(r)

}
showMessage();
//async and await

function reshma(){
    return new Promise(resolve=>{
        setTimeout(()=>resolve("helo reshma"),2000);

    })
}
async function d(){
    const f=await reshma();
    console.log(f);
}
d();