// Immediately Invoked Function Expression (IIFE)

//Named IIFE
(function chai(){
    console.log(`DB CONNECTED`);
})(); //This is IIFE (put function in parenthesis and Add parenthesis at end of the function)
// Then no need to call the function again like --->  chai()

//Unnamed IIFE
((name)=>{
    console.log(`DB CONNECTED TWO ${name}`)
})("Prajwal"); // IIFE Arrow function

 // ( ()=>(console.log("DB Connected")))()

( (name)=>(console.log(`DB Connected ${name}`)))('Prajwal')