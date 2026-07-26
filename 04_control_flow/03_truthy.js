// const userEmail="prajwal@gmail.com";

// if(userEmail){
//     console.log("Email available");
// }
// else{
//     console.log("UserEmail not available");
// }   


// Falsy Values
// false,0,-0, BigInt 0n, "", null, undefined, NaN

// Truthy Values
// "0","false", true, [], {}, " ", function(){}


// Nullish Coalescing Operator (??):Null undefined
let val1;
// val1=null??10;
val1=undefined??15;

// console.log(val1)

// Ternary operator

const iceTeaPrice=100
iceTeaPrice <= 80 ? console.log("Price less than or equal to 80") : console.log("More than 80");