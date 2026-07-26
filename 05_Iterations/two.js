// for of


// const arr=[1,2,3,4,5]

// for (const i of arr){
//     console.log(i)
// }

// const str="Hello World"
// for (const i of str){
//     console.log(i)
// }


// const greetings="Hello World"
// for (const greet of greetings){
//     console.log(greet)
// }

const map=new Map()
map.set('IN','India')
map.set('USA','United States of America')
map.set('Fr','France')
map.set('IN','India')

// console.log(map);
// for (const [key, value] of map){
//     console.log(key,'->',value)
// }


const myObject={
    js:"JavaScript",
    cpp:"C++",
    rb:"Ruby",
    swift:"Swift by apple"
}

for (const key in myObject){
    console.log(`${key} is shortcut for ${myObject[key]}`)
} 