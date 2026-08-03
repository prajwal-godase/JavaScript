const heros=["Thor","Spiderman"]
const HeroPowers={
    Thor:"Hammer",
    Spiderman:"Spider Sense",
    getSpiderPower: function(){
        console.log(`Spiderman has ${Spiderman}`)
    }
}

Object.prototype.prajwal=function(){
    console.log("Prajwal is present in all objects.")
}

// HeroPowers.prajwal()
// heros.prajwal()


// Inheritance

const User={
    name:"Prajwal",
    email:"prajwal@google.com"
}

const Teacher={
    makeVideo:true
}

const teachingSupport={
    isAvailable:false
}

const TASupport={
    makeAssignment:"JS Assignment",
    fullTime: true,
    __proto__:teachingSupport
}

// console.log(TASupport.isAvailable)

Teacher.__proto__=User;

// console.log(Teacher.name)

//Modern Technique
Object.setPrototypeOf(teachingSupport,Teacher)
console.log(teachingSupport.makeVideo)