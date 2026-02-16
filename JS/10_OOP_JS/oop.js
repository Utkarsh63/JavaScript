// const user = {
//     username: "hitesh",
//     loginCount: 8,
//     signedIn: true,

//     getUserDetails: function(){
//         console.log("Got user details from database");
//         console.log(`Username: ${this.username}`);
//         //console.log(this);
//     }

// }



// console.log(user.username)
// console.log(user.getUserDetails());
// //console.log(this);





function User(username, loginCount, isLoggedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Welcome ${this.username}`);

    }

    return this   //if we not write "return this" still it gives the value becoz here constructor fun. called implicitly 
}

const userOne = new User("hitesh", 12, true,)          // new is a constructor function protect us from overwrite 
const userTwo = new User("ChaiAurCode", 11, false)    
console.log(userOne);
console.log(userTwo);




