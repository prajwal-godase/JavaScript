function multiplyBY5(num){
    return num*5
}
multiplyBY5.power=2

console.log(multiplyBY5(5))
console.log(multiplyBY5.power)
console.log(multiplyBY5.prototype)


function createUser(username,score){
    this.username="Prajwal";
    this.score=10;
}

createUser.prototype.increment=function(){
    this.score++
}

createUser.prototype.printMe=function(){
    console.log(`Score is ${this.score}`)
}

const chai = new createUser("Chai",25)
const tea = new createUser("tea",30)
chai.printMe()