//Singleton
//Object.create()

//Object Literals
const mySym = Symbol("key1");
const mySym1 = Symbol("key2");

//const mySym2 = new Symbol("key2"); wrong way to declare symbol




const Jsusers = {
    name :  "utkarsh",
    "full name" : "Utkarsh Singh",
    [mySym] : "mykey1",
    age : 18,
    location : "kanpur",
    email : "utkarsh@gmail.com",
    lastlogininDays : ["monday","saturday"],

}
 console.log(Jsusers);
// console.log(Jsusers.email);
// console.log(Jsusers["full name"]);
// console.log(Jsusers[mySym]);
// console.log(typeof [mySym]);

Jsusers.email = "utkarsh@microsoft.com";  // change the email
//Object.freeze(Jsusers); // after it we can not manipuate object(Jsuser)
Jsusers.name = "SKY";

// console.log(Jsusers.email);
// console.log(Jsusers);

Jsusers.greeting = function(){    // create a function inside the object
    console.log("hello Js users")
}
Jsusers.greetingtwo = function(){    
    console.log(`hello Js users, ${this.name}`);
    
}
console.log(Jsusers.greeting());
console.log(Jsusers.greetingtwo());






