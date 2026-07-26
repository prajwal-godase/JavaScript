// const user={
//     name:"Prajwal",
//     cost:999,

//     WelcomeMessage:function(){
//         console.log(`${this.name}, Welcome to Website`);
//         // here this takes current context
//         console.log(this);
//     }

// }

// // user.WelcomeMessage()

// // user.name="Sam" // Context changed
// // user.WelcomeMessage()
// console.log(this); // In browser Global object is window object


// function chai(){
//     let username="Prajwal"
//     console.log(this);
// }
// chai()

// const chai=function(){
//     let username="Prajwal"
//     console.log(this.username);
// }
// chai()

// const chai=()=>{  // Arrow Function
//     let username="Prajwal"
//     console.log(this);
// }
// // chai()



// // Simple Arrow function

// const addTwo=(num1,num2)=>{
//     return num1+num2
// }
// console.log(addTwo(3,5));


// Implicit Return---> No need of curly braces and return keyword

// const addTwo=(num1,num2)=> num1+num2
// console.log(addTwo(3,5));

// const addTwo=(num1,num2)=> ({username:"Prajwal"}) // Object
// console.log(addTwo(3,5));


// const addTwo=(num1,num2)=>num1+num2
// console.log(addTwo(1,2))

