/*Count vowels: Count the vowels in "I learn Python".
Expected: 4.
*/
const text ="I learn python"
let count=0;

for(const letter of text.toLowerCase()){
    if("aeiou".includes(letter)){
        count=count+1;
}
}
console.log(count);
