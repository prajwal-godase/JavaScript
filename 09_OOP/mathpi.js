const descripter=Object.getOwnPropertyDescriptor(Math,'PI')
console.log(descripter)
Object.getOwnPropertyDescriptor(Math,'PI').writable=true
console.log(descripter)