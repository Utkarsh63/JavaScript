//const tinderuser = new Object();   Sigleton object

const tinderuser = {}

tinderuser.id = "utkarsh@gmail.com"
tinderuser.name = "utkarsh"
tinderuser.loggedin = false

//console.log(tinderuser);

const regularuser = {     ////** Nesting of Object
    email : "singh@gmail.com",
    fullname :{
        userfullname :{
            firstName: "Utkarsh",
            lastName: "Singh"

        }
    }

}
//console.log(regularuser.fullname.userfullname);

const obj1 = {1:"a" , 2 : "b"};
const obj2 = {3: "c" , 4: "d"};
const obj3 = {5: "a" , 6: "b"};

// const obj4 = {obj1 , obj2 };
// const obj4 = Object.assign({}, obj1 , obj2 , obj3); // assign oper. to add object 

const obj4 = {...obj1,...obj2,...obj3}  // Spread operator to add object mostly we used this 

//console.log(obj4);

const users = [   //// *** Declare object inside the array 
    {
        id: 1,
        email: "utk@gmail.com",
    },
    {
        id: 1,
        email: "utk@gmail.com",
    },
    {
        id: 1,
        email: "utk@gmail.com",
    },
]

// console.log(users[1].email)
 console.log(tinderuser);

// //// **IMP PROPERTY** 
// console.log(Object.keys(tinderuser));  // gives keys of tinderuser obj
// console.log(Object.values(tinderuser)); // gives value 
// console.log(Object.entries(tinderuser));


//console.log(tinderuser.hasOwnProperty('loggedin'));



//                       **********De-Structure**********

const course ={
    coursename : "JS in hindi ",
    price : "999",
    courseInstructor : "utkarsh"
}

//console.log(course.courseInstructor);    //  if we want to diplay more that one value
        // then we have to again and again course.....that why we use object destrutor

const{courseInstructor : Instructor} = course;
//console.log(courseInstructor);
console.log(Instructor);


//           ************************** Basics API *************************

// {
//     "name" : "utkarsh",
//     "email_id" : "us@gmail.com",
//     "price" : "free",
// }

[
    {},
    {},
    {},
]