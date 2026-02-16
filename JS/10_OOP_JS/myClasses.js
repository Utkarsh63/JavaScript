// class user {
//     constructor(username,email,pwd){
//         this.username = username;
//         this.email = email;
//         this.pwd = pwd;
//     }
//     encryptpwd(){
//         return `${this.pwd}abc`
//     }
//     changeUsername(){
//         return `${this.username.toUpperCase()}`
//     }
// }
// const chai = new user("utkarsh ", "us@example.com", 1234)


// console.log(chai.encryptpwd());
// console.log(chai.changeUsername());


//behind the scene 

function User(username , email , pwd){
    this.username = username;
    this.email = email;
    this.pwd = pwd;
}

User.prototype.encryptpwd = function(){
    return `${this.pwd}abc`
}
User.prototype.changeUsername = function(){
    return `${this.username.toUpperCase()}`
}

const tea = new User("hitesh","ht@example.com",8753)

console.log(tea.encryptpwd());
console.log(tea.changeUsername());
