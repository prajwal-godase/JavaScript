const user={
    username:"Prajwal",
    loginCount:10,
    signedIn:true,
    getUserDetails:function(){
        // console.log(`username: ${this.username}`)
        console.log(this)
    }
}

// console.log(user.username)
// console.log(user.getUserDetails())
// console.log(this)

function User(username, loginCount, isLoggedIn){
    this.username=username;
    this.loginCount=loginCount;
    this.isLoggedIn=isLoggedIn;
    this.greetings=function(){
        console.log(`Welcome ${this.username}`);
    }
    return this;
}

const UserOne=new User("Prajwal",10,true)
const UserTwo=new User("Tushar",15,false)
console.log(UserOne.constructor)
