class User{
    constructor(username){
        this.username=username;
        
    }
    logMe(){
        return(`Username is:${this.username}`)
    }
}

class Teacher extends User{
    constructor(username,email,password){
        super(username)
        this.email=email;
        this.password=password;
    }
}
const t1=new Teacher("Prajwal","praj@google.com",789)
console.log(t1.username)