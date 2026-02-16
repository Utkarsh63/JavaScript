const promiseOne = new Promise(function(resolve,reject){
    //Do an async task
    // DB calls, cryptography, network
    setTimeout(function(){
        console.log("async task is completed ");
        resolve();
    },1000)
})

promiseOne.then(function(){         // resolve is dirctly connected to then
    console.log("Promise Consumed");
    
})
 




// we can create promise also without declaring  variable

new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Async task 2");
        resolve()
    }, 1000)

}).then(function(){
    console.log("Async 2 resolved");
})


 


// const promiseThree = new Promise(function(resolve,reject){
//     setTimeout(function(){
//         resolve({user : "Utkarsh" , email : "us@example.com"})
//     })

// },1000)

// promiseThree.then(function(user){
//     console.log(user);
    
// })


const promisefour = new Promise(function(resolve,reject){    
    setTimeout(function(){
        let error = false;
        if(!error){
            resolve({username : "Hitesh" , password : 123})            
        }
        else{
            reject("ERROR : Something Went Wrong")
        }
    })
})

promisefour.then(function(user){
    console.log(user);
    return user.username
}).then((myusername) => {                  // Chaining
    console.log(myusername);
    
}).catch(function(error){
    console.log(error);
    
}).finally(() => console.log("the promise is either resolved or rejected"));
 


// this is another ways to write promise using async await by help of try&catch block

const promisefive = new Promise(function(resolve,reject){    
    setTimeout(function(){
        let error = false;
        if(!error){
            resolve({username : "Javascript" , password : 123})            
        }
        else{
            reject("ERROR : Something Went Wrong")
        }
    })
})

async function consumePromiseFive (){
    try {
        const response = await promisefive;
        console.log(response);
        
    } catch (error) {
        console.log(error);
                
    }

}

consumePromiseFive()



async function getAllUsers(){
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        console.log(response);
        
    } catch (error) {
        console.log("E: ",error);                
    }

}

getAllUsers();



fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {
return response.json();
})
.then((data) => {
    console.log(data);
    
})
.catch((error) => console.log(error))