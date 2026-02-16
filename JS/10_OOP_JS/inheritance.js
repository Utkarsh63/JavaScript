class User{
    constructor (username){
        this.username = username;
    }

    logme(){
        console.log(`USERNAME is ${this.username}`);
        
    }
}

class Teacher extends User {
    constructor(username,email,password){
        super(username);
        this.email = email;
        this.password = password;
    }

    addCourses(){
        console.log(`A new course was added by ${this.username}`);
    }
}

const chai = new Teacher("Utkarsh", "us@example.com", 123)

// chai.logme();
// chai.addCourses();

const masalaChai = new User("masalachai");

masalaChai.logme()
console.log(masalaChai === chai);

console.log(chai instanceof Teacher);
console.log(chai instanceof User);
