let nums=[1,2,3,4,5,6,7,8,9,10]

// let newNums=nums.map((item) => item*10).map((item)=> item+1).filter((item) => item>=40)
// console.log(newNums);

let newNums=nums.reduce((acc, currVal) => (acc+currVal),0)
console.log(newNums)
