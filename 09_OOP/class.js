// class User{
//     constructor(username,email,password){
//         this.username=username;
//         this.email=email;
//         this.password=password;
//     }
//     encryptPassword(password){
//         return(`${this.password}abc`)
//     }
//     changeUsername(username){
//         return(`Username is:${this.username.toUpperCase()}`)
//     }
// }

// const user1= new User("Prajwal","prajwal@gmail.com",123)
// console.log(user1.encryptPassword())
// console.log(user1.changeUsername())

//Behind the scene

function User(username,email,password){
    this.username=username;
    this.email=email;
    this.password=password;
}

User.prototype.encryptPassword=function(){
    return(`${this.password}abc`)
}
User.prototype.changeUsername=function(){
    return(`${this.username.toUpperCase()}`)
}

const user2= new User("Tushar","tushar@gmail.com",1234)
console.log(user2.encryptPassword())
console.log(user2.changeUsername())
