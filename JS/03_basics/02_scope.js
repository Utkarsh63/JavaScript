//var c =300;
let a =300;
if(true){
    let a =10
    const b = 30
//    console.log("inner: ", a);
}
//console.log(a);


function one(){
    const username = "Utkarsh";

    function two(){
        const website = "Youtube";
        //console.log(username);
    }
    //console.log(website);
    
    two()
}
one()




//console.log(addone(5));

function addone(num){
    return num+1
}




//console.log(addTwo(5));

const addTwo = function(num){    // we can also delare a function by assigning them as variable but we cannot use  this before intiallization 
        return num+2             // like we did in the above it   
}